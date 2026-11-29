---
name: static-assets-cache-plan
description: "HueFlow's OpenNext incremental cache moved from KV to read-only static assets (live 2026-09-27); KV binding still to remove"
metadata:
  node_type: memory
  type: project
  modified: 2026-09-27T07:04:41.713Z
---

Done 2026-09-27 in commit 05d5c14, live as worker version 0fd718e1. `open-next.config.ts` serves the cache from `staticAssetsIncrementalCache`, wrapped so that `set`/`delete` are no-ops, which keeps "read-only cache" errors out of the logs. The wrapper keeps `name` = "cf-static-assets-incremental-cache", because populate-cache matches that name to copy the cache files into assets.

Effects:
- `npm run deploy` makes zero KV writes, so the KV quota can no longer block a deploy.
- Live pages return `x-nextjs-cache: HIT`, with ~0.1-0.2 s server time.

Still to do, with the user's OK and about a week after 2026-09-27: remove the `NEXT_INC_CACHE_KV` binding and namespace from wrangler.jsonc.

**Why:** the KV free tier (1,000 writes/day) blocked deploys, see [[kv-quota-deploy-bypass]]. The site has no revalidation: all routes use `revalidate = false`, and there is no revalidateTag.

**How to apply:** if ISR or revalidation is added later, the read-only cache breaks it, so move to R2 plus regional cache instead.
