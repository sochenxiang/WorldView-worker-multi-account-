# WorldView Multi-Account Version

This folder is for the architecture where each category is maintained by a different person/account.

## Structure

```text
main-site/              # The public website. It reads collector APIs.
collectors/general/     # One collector account/site for general news.
collectors/politics/    # One collector account/site for politics.
collectors/finance/     # One collector account/site for finance.
collectors/tech/        # One collector account/site for technology.
collectors/environment/ # One collector account/site for climate/environment.
collectors/health/      # One collector account/site for health.
collectors/science/     # One collector account/site for science.
collectors/culture/     # One collector account/site for culture.
```

## Deployment order

1. Deploy each collector first.
2. Copy each collector's public Worker URL.
3. Paste those URLs into `main-site/worker.js` under `COLLECTORS`.
4. Deploy `main-site`.

## Collector data flow

Each collector:

- has its own Cloudflare account if you want separate team ownership;
- has its own KV namespace named however you like;
- writes only its own category cache;
- exposes `/api/news` and `/api/news/stream`.

## Main site data flow

The main site:

- does not crawl;
- does not need collector KV access;
- calls the collector URL for the requested category;
- returns the collector's cached data to users.

## Important

If a collector URL is not replaced in `main-site/worker.js`, that category will return:

```json
{ "ok": false, "message": "Collector URL not configured" }
```
