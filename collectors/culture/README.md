# WorldView Culture Collector

This Worker only collects the `culture` category.

## Required Cloudflare setup in this collector account

1. Create one KV namespace, for example: `NEWS_KV_CULTURE`.
2. Copy its namespace ID into `wrangler.toml`.
3. Deploy this folder as an independent Worker.

## Endpoints

- `/api/health`
- `/api/news?category=culture&region=Asia&limit=50`
- `/api/news/stream?category=culture&region=Asia&limit=50`

The main website can read this collector through its public Worker URL.
