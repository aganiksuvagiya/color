---
name: feature-video-never-merge
description: The feature/video branch (HueFlow video projects under videos/) must never be merged into any other branch
metadata:
  node_type: memory
  type: project
  modified: 2026-10-06T17:09:12.403Z
---

The user said (2026-10-06): "feature/video aa aek branch merge nthi krvani", meaning the `feature/video` branch must never be merged. It holds the HyperFrames video projects under `videos/` (for example `videos/hueflow-kinetic-reel`), not site code. The live site was deployed from `theme/light-premium-homepage` (commit 5f9311a, 2026-09-28); since 2026-10-06 deploys come only from `develop` ([[deploy-from-develop]]).

**Why:** the video work is kept separate from the website. Merging it would put large video and render files into the site branches, and deploying from `feature/video` would drop site commits it doesn't have (for example the 5 best-colors-for pages in 5f9311a).

**How to apply:** never merge, rebase or cherry-pick `feature/video` into `main`, `theme/light-premium-homepage` or any other branch, and don't open a PR from it. Don't deploy the site from `feature/video`. Video commits stay on `feature/video` only, and only when the user asks ([[feedback_no_auto_commit]]). Site deploys follow [[feedback_no_auto_deploy]].
