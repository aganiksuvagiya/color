# Pinterest pin kit (2026-12-10)

`hueflow-pins.csv` holds 41 ready Pins for Pinterest's bulk upload: one per palette sheet image on the site.

- **27 industry Pins** go to the board "Website Color Palettes by Industry", for example `/best-colors-for/fitness-websites/palettes.png`, linking to the page.
- **14 color combination Pins** go to the board "Color Combinations", for example `/color-combinations/blue-and-orange/palettes.png`.
- Every image is 1000×1500 (2:3, the shape Pinterest shows best), with each swatch labeled with its hex code and the page address at the bottom.
- Titles and descriptions come from the pages themselves. Titles are at most 68 characters (the limit is 100) and descriptions at most about 450 (the limit is 500). Each Pin also has up to 10 keywords.
- Pins are scheduled 3 a day at 10:00, 16:00 and 21:00 over 14 days. The pages that had clicks or top-10 positions before the October drop go first: fitness, education, healthcare, finance, moving company, photography and so on.
- Checked 2026-12-10: all 41 images return a 1000×1500 PNG, and all 41 links return 200 with `index, follow` and a self-canonical.

Pinterest's column rules are in [Bulk upload Pins](https://help.pinterest.com/en/business/article/bulk-upload-video-pins). A business account can upload up to 200 Pins per file.

## Steps for the owner

Do these from your own Pinterest account. Claude doesn't create accounts or post.

1. **Create a free Pinterest business account**, or switch your personal account to a business one. Use the HueFlow name and logo, and set the website to `https://hueflow.site`.
2. **Optional but useful: claim the website.** In Pinterest settings, under claimed accounts, claim `hueflow.site` with the HTML tag option. Send the tag's `content` value and it gets added to the site's `<head>` and deployed. Claiming puts your name and profile on every Pin from hueflow.site and unlocks website analytics.
3. **Make the file fresh on the day you upload.** A Pin whose date is already past publishes immediately, so all 41 would go out at once. Run this with tomorrow's date:

   ```bash
   npm run pinterest -- --start 2026-12-12
   ```

   It rewrites `docs/pinterest/hueflow-pins.csv`. `--per-day 1` or `--per-day 2` spreads the Pins over more days.
4. **Upload on a computer** (not the app). Click the arrow at the top right of Pinterest, then **Settings** → **Import content** → **Upload .csv or .txt file** → **Upload**, and drop in `hueflow-pins.csv`. Pinterest creates both boards and emails you when the import is done.
5. **Send the Pinterest profile URL.** It goes into `socialProfiles` in `lib/seo/site-config.ts`, so search engines link the HueFlow brand to the profile (Organization `sameAs`).

## After the upload

- In GA4, watch referral traffic from `pinterest.com`. In Pinterest analytics, watch impressions, saves and outbound clicks per Pin.
- Pins take weeks to months to build up in Pinterest search, so judge them after about 30 days, not after a few.
- For more Pins later, new palette sheet pages show up in the script automatically. Run it again, and upload only the new rows to avoid duplicate Pins.
