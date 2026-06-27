const COLLECTORS = {
  general: 'https://REPLACE-general-collector.workers.dev',
  politics: 'https://REPLACE-politics-collector.workers.dev',
  finance: 'https://REPLACE-finance-collector.workers.dev',
  tech: 'https://REPLACE-tech-collector.workers.dev',
  environment: 'https://REPLACE-environment-collector.workers.dev',
  health: 'https://REPLACE-health-collector.workers.dev',
  science: 'https://REPLACE-science-collector.workers.dev',
  culture: 'https://REPLACE-culture-collector.workers.dev'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return json({ ok: true, service: 'WorldView main site', mode: 'multi-account-collectors', time: new Date().toISOString() });
    }

    if (url.pathname === '/api/config') {
      return json({ ok: true, mode: 'multi-account-collectors', categories: Object.keys(COLLECTORS) });
    }

    if (url.pathname === '/api/news' || url.pathname === '/api/news/stream') {
      return proxyCollectorNews(url);
    }

    return env.ASSETS.fetch(request);
  }
};

async function proxyCollectorNews(url) {
  const category = normalizeCategory(url.searchParams.get('category') || 'general');
  const collector = COLLECTORS[category];

  if (!collector || collector.includes('REPLACE-')) {
    return json({ ok: false, message: `Collector URL not configured for category: ${category}`, articles: [] }, { status: 500 });
  }

  const target = new URL('/api/news', collector);
  for (const [key, value] of url.searchParams.entries()) target.searchParams.set(key, value);
  target.searchParams.set('category', category);

  const response = await fetch(target.toString(), {
    headers: { 'Accept': 'application/json' },
    cf: { cacheTtl: 60, cacheEverything: false }
  });

  const data = await response.json().catch(() => ({ ok: false, message: 'Collector returned invalid JSON', articles: [] }));

  if (url.pathname === '/api/news/stream') {
    return new Response(`${JSON.stringify({ ...data, type: 'final', done: true })}\n`, {
      status: response.ok ? 200 : 502,
      headers: {
        'Content-Type': 'application/x-ndjson; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }

  return json(data, { status: response.ok ? 200 : 502 });
}

function normalizeCategory(category) {
  return Object.prototype.hasOwnProperty.call(COLLECTORS, category) ? category : 'general';
}

function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(init.headers || {})
    }
  });
}
