---
name: feedback_weekly_branches
description: "Growth-plan work goes on one branch per week (week-1, week-2...), left uncommitted until the owner says to commit and push at week end"
metadata:
  node_type: memory
  type: feedback
  modified: 2026-10-31T22:42:44.552Z
---

From 2026-10-23 the owner wants the research report's growth plan done on one branch per week: `week-1`, `week-2`, ... Each branch is cut from the latest `develop`. Work stays **uncommitted** during the week ("commit na krvu"). At the end of the week, when the owner says so, commit and push that week's branch ("week pramane push marsu").

**Why:** they want each week's changes reviewed and pushed as one unit, not as many small commits.

**How to apply:**
- Start each week's work on a fresh `week-N` branch from `develop`.
- Don't commit or push mid-week, even after a task passes checks. Ask at week end.
- Production deploys still go only through a clean, pushed `develop`, and only on request ([[deploy-from-develop]], [[feedback_no_auto_deploy]]). So a week branch must be merged into `develop` before it goes live. Ask first ([[feedback_no_auto_commit]]).
- `week-1` (2026-10-26 to 11-01 in the report plan) started 2026-10-23 from `develop` `de8c03a`. On 2026-10-24 the owner said to do week-2 work on the same `week-1` branch, still uncommitted ("aa j branch ma kri nakh chalse"). Follow the owner's latest word over the one-branch-per-week rule. `week-1` (weeks 1+2) was committed (3f98e15), pushed, merged into develop and deployed on 2026-10-24 at the owner's request. Start the next week's work on a fresh branch from develop. `week-2` (cut from develop 3f98e15) was committed as e0a43bf, pushed, fast-forwarded into develop and deployed on 2026-10-29 at the owner's request ("Deploy karo"). Next week's work goes on a fresh `week-3` from develop. `week-3` was cut from develop 553fa1d on 2026-11-01. Its first commit, 562d8bb (the cache-interception 5xx fix), was committed, merged into develop and deployed the same day at the owner's explicit request ("ha deploy kr ane test kr"), ahead of week end because it was urgent. Later week-3 work continues on that branch, uncommitted. Its second commit, bb5c5e7 (color rewrites, noindex of template color pages, meaning redirects), was also committed, merged and deployed the same day at the owner's request ("Ha, deploy karo").
