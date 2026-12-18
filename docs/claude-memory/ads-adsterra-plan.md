---
name: ads-adsterra-plan
description: "HueFlow ads: AdSense script only so far; Adsterra hueflow.site approved with 3 inactive units, plan is 300x250 only, waiting for the ad code"
metadata:
  node_type: memory
  type: project
---

As of 2026-10-19 the repo has only Google AdSense: the script in `app/layout.tsx` (`ca-pub-1726872213486410`) and `public/ads.txt`. There are no ad units in the code, and nothing from Adsterra in the code or any branch's git history.

In the Adsterra dashboard `hueflow.site` is Approved with 3 Inactive units (they need the code on the site, then RESUBMIT): Banner 160x300 (id 30897084), Banner 300x250 (id 30912817), Native Banner (id 30766784).

Plan discussed with the user: use only the 300x250 banner through one reusable lazy-loaded `AdSlot` component placed in the shared page templates (content-page sidebar, hubs after the featured grid, tool pages between "How to use" and FAQ, converter pages, landing pages, homepage lower half). Never on `/generator`, `/profile`, static pages, 404, above the fold or inside a tool. Full placement list is in `docs/GROWTH-PLAN.md`, section "Ads".

**Why:** the user wants ads on all pages but the site relies on SEO and Core Web Vitals, so ads must not shift the layout or slow the page.

**How to apply:** don't invent Adsterra keys. Wait for the user to paste the 300x250 ad code (dashboard row menu, "Get code"), then build the component. Ask before committing or deploying ([[feedback_no_auto_commit]], [[feedback_no_auto_deploy]]). Also update `/privacy` for AdSense and Adsterra cookies. Related: [[growth-plan-in-progress]].
