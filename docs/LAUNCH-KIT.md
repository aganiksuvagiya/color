# HueFlow launch kit (rewritten 2026-12-21)

The owner posts everything from their own accounts. Nothing here is on record as sent. The first version (2026-10-24, updated 2026-11-19) is in git history.

## Read this first

- **Add your own reason.** Every draft has a `[YOUR WORDS: ...]` line. Write one or two true sentences about why you started HueFlow and delete the brackets. The old drafts had an invented story there ("I kept picking palettes that..."). Don't use it unless it really happened to you.
- **Change the rest into your own way of talking.** Reddit readers notice text that sounds machine-written, and simple English is fine.
- **Hacker News is different.** Its guidelines (read again 2026-12-21) say not to put generated text in posts and not to post generated or AI-edited comments. So there is no HN draft here, only facts.
- **Never ask for upvotes**, on any of these sites.
- **Check the rules on the day** for Reddit, Product Hunt and AlternativeTo. Those sites blocked the check on 2026-12-21, so their current rules are not confirmed here.

## What to expect

These posts bring visitors and feedback. The lasting gain for Google comes later, if someone who saw the tool links to it from their own site. One post won't bring the October numbers back.

| Place | Link to hueflow.site | Checked 2026-12-21 |
|---|---|---|
| TOOOLS.design | Normal link (no `nofollow`) | On its color page, 102 tools. The site says less than 4% of submissions get in. |
| Uneed | Normal link, but only from an upvote score of 20 on the free plan | The next free date is **2027-10-20**. Paid dates cost $19.99 or $39.99, so skip it for now. |
| SaaSHub | `nofollow` on the Coolors page | Still useful: people compare tools there. |
| Microlaunch | Normal link on the page checked | Its submit link opened a price page ($39). No free option seen, so skip it. |
| Reddit, Hacker News, Product Hunt, AlternativeTo | Not checked | Treat them as visitors and feedback, not links. |
| DEV.to | Don't | Its rules forbid AI-assisted articles that promote your own product, and articles written mainly for backlinks. |

## Schedule

US morning (8 to 10 am ET) is 6:30 to 8:30 pm in India.

| When | What |
|---|---|
| Mon-Tue, Dec 21-22 | Fill in TOOOLS.design, SaaSHub and AlternativeTo. About 10 minutes each. |
| **Tue, Dec 22, 6:30-8:30 pm IST** | **First post: r/SideProject.** If you can't answer comments that evening, use Tue, Dec 29. |
| Sat, Jan 2 | r/webdev, Showoff Saturday |
| Tue, Jan 5, 6:30-8:30 pm IST | Show HN. Stay for the first 2 to 3 hours. |
| Sat, Jan 9 | r/web_design, if its rules allow it |
| Tue, Jan 12, 1:31 pm IST (12:01 am PT) | Product Hunt |
| Jan 15 | Check Search Console and GA4 for new sites that link or send visitors. |

If a post brings a problem to light, fix it before the next one.

## 1. First post: r/SideProject

**Image:** `reddit-2-generator-preview.png`, because the text describes exactly this screen.

**Title**

> I made a free palette generator that shows your colors on a small sample UI, with the contrast worked out

**Text**

> [YOUR WORDS: one or two sentences on why you started this.]
>
> Five colors can look great side by side and still not work on a page. White text on a #FACC15 yellow button is 1.53:1, and WCAG asks for 4.5:1. You can't see that from the swatches.
>
> So in HueFlow you press Preview (it says UI on phones) and your palette goes onto a small dashboard: a nav bar, stat cards, badges, a link and three buttons. Under it you get the contrast for body text, the main button label and links, with a pass or a fail.
>
> There is also a color blindness view, and you can export to Tailwind, CSS, SCSS, JSON or Swift. It's free, and you don't need an account for any of that.
>
> https://hueflow.site/generator
>
> One thing I'm not sure about: it's always the same dashboard, which doesn't tell you much if you're making a shop or a blog. What would you want to see your colors on?

**After posting:** answer every comment that evening in your own words. If someone finds a bug, say thanks and say when you'll look at it.

## 2. r/webdev, Showoff Saturday

Different angle: how it works. Don't reuse the r/SideProject text.

**Title:** `[Showoff Saturday] Palette generator that picks the readable label color for you`

> [YOUR WORDS: one sentence on who you are or why you built it.]
>
> The part I'd like feedback on is how it picks text colors. For every button and badge it measures white, near-black and the palette's own dark color with the WCAG 2 formula, then uses the one with the highest contrast. So #3B82F6 gets near-black text (5.13:1), not white (3.68:1).
>
> That's correct by the numbers, but plenty of real sites put white on that blue. Would you want a tool to follow the formula, or let you override it?
>
> Next.js on Cloudflare Workers. Free, no account needed: https://hueflow.site/generator

## 3. r/web_design

**Image:** `reddit-1-sample-website.png`

**Title:** `Color palettes for 25+ kinds of websites, each shown on a sample page`

> [YOUR WORDS: one sentence.]
>
> Each palette is shown on a small sample site, with the job of every color (buttons, cards, background, text) and the contrast of the text, button and links. The healthcare one has 8 palettes: https://hueflow.site/best-colors-for/healthcare-websites
>
> Do the sample pages help you judge a palette, or would you rather see it on a full page?

## 4. Show HN: facts only, you write it

Submit `https://hueflow.site/generator`. HN asks for "how and why" and something people can try without signing up.

- The generator shows a palette on a small dashboard and gives WCAG contrast for body text, button label and links.
- Label color: the highest contrast of white, near-black and the palette's own dark color.
- Color blindness view: Machado, Oliveira and Fernandes (2009), in linear RGB, for three types.
- Next.js on Cloudflare Workers, through OpenNext.
- The site loads Google Analytics and an AdSense script. If someone asks, say so.
- If someone asks whether AI helped build it, answer truthfully.
- Longer write-up: https://hueflow.site/blog/palettes-on-a-real-website

## 5. Product Hunt

- **Name:** HueFlow
- **Tagline (53 characters):** See your color palette on a sample UI before using it
- **Description:** Free color palette generator that shows your colors on a sample UI with WCAG contrast for text, buttons and links. Includes a color blindness view. Export to Tailwind, CSS, SCSS, JSON or Swift. No account needed.
- **Topics:** Design Tools, Developer Tools, Accessibility
- **Images:** `1-preview.png`, `3-healthcare.png`, `2-a11y.png`, `4-export-tailwind.png`

**First comment**

> Hi! [YOUR WORDS: why you started this.]
>
> HueFlow puts a palette on a small sample UI and works out the contrast for text, buttons and links, so you can spot an unreadable button before it's in your code. There's a color blindness view too, and exports for Tailwind, CSS, SCSS, JSON and Swift.
>
> The preview is one dashboard for now. Tell me what you'd want to see next to it: a shop, a blog, a mobile screen?

## 6. Listings

**TOOOLS.design** (toools.design/submission, 120 characters at most)

- Tool name: `HueFlow`
- Link: `https://hueflow.site/generator`
- Pricing: Free
- Description:
  > Free palette generator that shows your colors on a sample UI with WCAG contrast. Exports to Tailwind and CSS.

**SaaSHub** (saashub.com/services/submit). It asks people, not AI agents, to submit.

- Website: `https://hueflow.site`
- Categories: Design Tools, Color Tools
- Competitors: Coolors, Adobe Color, Color Hunt, Paletton. Without competitors the listing goes to the bottom of the queue.
- Description:
  > HueFlow is a free color palette generator for designers and developers. Lock the colors you like, shuffle the rest, and see the palette on a sample UI with WCAG contrast for text, buttons and links. It has a color blindness view and exports to Tailwind, CSS, SCSS, JSON, Swift, Android, SVG, PNG, ASE and PDF. The site also has color converters, a contrast checker and palettes by industry. No account needed to generate, preview or export these formats.
- Verifying needs an email address at hueflow.site and gives the listing priority.

**AlternativeTo** (needs an account with a verified email; its terms say the queue is usually months long)

- Search for HueFlow first, so there is no duplicate.
- Alternative to: Coolors, Adobe Color, Color Hunt, Paletton
- Description: use the SaaSHub text.

**GitHub lists:** awesome-a11y ("Colors and Contrast") and awesome-tailwindcss ("Tools") take pull requests. The Tailwind list bans pull requests written by AI, so write both by hand. Checked 2026-11-19.

## Likely questions

Facts to answer from. Write the reply yourself.

- **Is it really free?** Yes. No paid plan.
- **Do I need an account?** Not to generate, preview, check contrast or export. The exception is Figma tokens, which unlock at 200 points, and points need an account. Don't write "every export is free without an account".
- **How is it different from Coolors?** Say what HueFlow does. Don't claim that Coolors lacks something unless you checked it that day.
- **Does it handle APCA?** No, WCAG 2 contrast only.
- **Tracking?** Google Analytics and an AdSense script.

## Screenshots

Taken from the live site on 2026-12-21 (1600×1000 at 2x), kept outside the repo in the session notes folder, `launch-screenshots-2026-12-21/`:

1. `1-preview.png`: generator with the preview open
2. `2-a11y.png`: contrast table
3. `3-healthcare.png`: healthcare palette on a sample website
4. `4-export-tailwind.png`: Tailwind export
5. `5-color-codes.png`: color codes table
6. `reddit-1-sample-website.png`, `reddit-2-generator-preview.png`: close crops that stay readable on a phone

## After each post

- Write the date, link and result here.
- Look at GA4 for referral visits the next day.
- Tell the session about bugs and good ideas from the comments.

| Date | Place | Link | Result |
|---|---|---|---|
| | | | |
