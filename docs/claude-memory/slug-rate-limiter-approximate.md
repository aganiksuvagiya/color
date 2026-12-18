---
name: slug-rate-limiter-approximate
description: The SLUG_RATE_LIMITER (30/60s) is exact in local preview but approximate live; 100+ requests can pass before 429s start
metadata:
  node_type: memory
  type: project
  modified: 2026-10-22T20:40:40.134Z
---

`middleware.ts` rate-limits slug routes with the Workers Rate Limiting binding `SLUG_RATE_LIMITER` (limit 30, period 60, key `cf-connecting-ip`). In `opennextjs-cloudflare preview` it returns 429 at exactly about 30 requests. On live hueflow.site (tested 2026-10-23 after the Next 16 deploy):
- about 235 sequential and parallel requests from one IP all got 200;
- in a burst of 300 parallel requests, only 8 got 429.

**Why:** Cloudflare's limiter keeps cached counts per location, and they update eventually, so bursts can overshoot the limit by a lot. The docs say so ("Requests can exceed your configured limit before those updates arrive"). It is not a bug and not caused by the Next 16 upgrade.

Branch `week-1` (2026-10-23, not live yet) raises the limit to 120/60s, because free plans can't verify bots for an exemption.

**How to apply:** don't treat "no 429 after 30 requests" on live as broken. To test it live, send a large parallel burst. If the owner ever needs a strict limit, the documented option is a Durable Object limiter. Related: [[nextjs-unsupported-build-flag]], [[hueflow-project-overview]].
