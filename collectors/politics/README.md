# WorldView Politics Collector

This Worker only collects the `politics` category.

## Required Cloudflare setup in this collector account

1. Create one KV namespace, for example: `NEWS_KV_POLITICS`.
2. Copy its namespace ID into `wrangler.toml`.
3. Deploy this folder as an independent Worker.

## Endpoints

- `/api/health`
- `/api/news?category=politics&region=Asia&limit=50`
- `/api/news/stream?category=politics&region=Asia&limit=50`

The main website can read this collector through its public Worker URL.
