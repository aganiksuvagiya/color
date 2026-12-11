---
name: kv-quota-deploy-bypass
description: "How to deploy HueFlow when `npm run deploy` fails on the Workers KV free-tier daily write limit (code 10048)"
metadata:
  node_type: memory
  type: project
  modified: 2026-09-24T17:53:43.946Z
---

`npm run deploy` (opennextjs-cloudflare deploy) first bulk-writes ~500 prerendered pages into the KV incremental cache. The Workers Free plan allows 1,000 KV writes/day (resets 00:00 UTC = 05:30 IST). When crawlers use up that quota, deploy fails with "your account has reached the free usage limit ... [code: 10048]".

Bypass (used 2026-09-24, deployed version e13cb6c8): run `npx opennextjs-cloudflare build`, then `npx wrangler deploy --autoconfig=false`. A plain `npx wrangler deploy` does not work: wrangler autoconfig detects OpenNext and hands off to its deploy, which retries the KV populate.

**Why:** the bypass ships the worker without filling the cache. Pages render on demand and their KV writes fail until the quota resets, but visitors still get the pages.

**How to apply:** only deploy when the user asks, see [[feedback_no_auto_deploy]]. After the quota resets, run a normal `npm run deploy` to fill the cache. Related: [[hueflow-project-overview]].
