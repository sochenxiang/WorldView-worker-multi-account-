# WorldView Science Collector

This Worker only collects the `science` category.

## Required Cloudflare setup in this collector account

1. Create one KV namespace, for example: `NEWS_KV_SCIENCE`.
2. Copy its namespace ID into `wrangler.toml`.
3. Deploy this folder as an independent Worker.

## Endpoints

- `/api/health`
- `/api/news?category=science&region=Asia&limit=50`
- `/api/news/stream?category=science&region=Asia&limit=50`

The main website can read this collector through its public Worker URL.
