#!/usr/bin/env node
// Builds a CSV for Pinterest's "Import content" bulk upload (business accounts, up to 200 Pins
// per file): one Pin per palette sheet image (1000x1500), linking to its page.
//
//   npm run pinterest -- [--start 2026-12-12] [--per-day 3] [--out docs/pinterest/hueflow-pins.csv]
//   npm run pinterest -- --only colorPalettes [--start 2026-12-12]
//
// Without --only: the industry and color-combination sheets (/best-colors-for/<slug>/palettes.png,
// /color-combinations/<slug>/palettes.png) go to docs/pinterest/hueflow-pins.csv.
// --only colorPalettes: the /color-palettes/<tag>/palettes.png sheets (added 2026-12-11) go to
// docs/pinterest/hueflow-pins-color-palettes.csv, 2 a day at 13:00 and 19:00, between the first
// file's 10:00, 16:00 and 21:00, so both files can run over the same days.
//
// --start is the first publish day (default: tomorrow). Pinterest publishes a Pin at once when its
// date is in the past, so regenerate the file on the day you upload it.
// Column rules: https://help.pinterest.com/en/business/article/bulk-upload-video-pins
//
// The page data lives in TypeScript with "@/..." imports, so it's loaded with jiti (installed with
// Tailwind and ESLint). The titles, descriptions and palettes are the ones the pages show.

import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "package.json"));
const { createJiti } = require("jiti");
const jiti = createJiti(path.join(root, "package.json"), { alias: { "@": root } });

const { siteConfig } = await jiti.import(path.join(root, "lib/seo/site-config.ts"));
const { findEntry } = await jiti.import(path.join(root, "lib/seo/content.ts"));
const { richColorCombinations } = await jiti.import(path.join(root, "lib/seo/color-combinations-rich.ts"));
const sheets = await jiti.import(path.join(root, "lib/seo/palette-sheets.ts"));
const library = await jiti.import(path.join(root, "lib/palette-library.ts"));

// ---- options ----
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const only = option("only", "");
if (only && only !== "colorPalettes") throw new Error(`--only takes "colorPalettes", got "${only}"`);
const tagsOnly = only === "colorPalettes";
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const start = option("start", tomorrow);
const TIMES = tagsOnly ? ["13:00:00", "19:00:00"] : ["10:00:00", "16:00:00", "21:00:00"];
const perDay = Math.max(1, Math.min(TIMES.length, Number(option("per-day", String(TIMES.length)))));
const out = path.resolve(root, option("out", tagsOnly ? "docs/pinterest/hueflow-pins-color-palettes.csv" : "docs/pinterest/hueflow-pins.csv"));
if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) throw new Error(`--start must look like 2026-12-12, got "${start}"`);

const SITE = siteConfig.domain.replace(/\/$/, "");
const BOARDS = {
  bestColorsFor: "Website Color Palettes by Industry",
  colorCombinations: "Color Combinations",
  // The board the HueFlow Pinterest account already has.
  colorPalettes: "Color Palettes",
};
const BASE_KEYWORDS = {
  bestColorsFor: ["website color palette", "website color scheme", "hex codes", "brand colors"],
  colorCombinations: ["color combination", "color palette", "hex codes", "color scheme"],
  colorPalettes: ["color palette ideas", "aesthetic color palette", "hex codes", "color scheme"],
};

// Industry pages draw each palette on a sample website; combination pages list the palettes.
const CLOSING = {
  bestColorsFor: "Tap through for every hex code, a live website preview and contrast checks. Free on HueFlow.",
  colorCombinations: "Tap through to copy every hex code. Free on HueFlow.",
};

// Pages that had clicks or top-10 positions before the October drop go first.
const FIRST = [
  "fitness-websites",
  "education-websites",
  "healthcare-websites",
  "finance-websites",
  "moving-company-websites",
  "photography-websites",
  "automotive-websites",
  "pet-websites",
  "wedding-websites",
  "beauty-salon-websites",
  "travel-websites",
  "coffee-shop-websites",
  "blue-and-orange",
  "green-and-purple",
];

// Tag Pins: the holiday and winter boards first (it's December), then the styles and colors
// people search Pinterest for most.
const FIRST_TAGS = ["christmas", "winter", "pastel", "pink", "earthy", "vintage", "minimal", "luxury", "blue", "green", "neon", "dark"];

// ---- helpers ----
function clip(text, max) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function listNames(names) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function publishDate(index) {
  const day = new Date(`${start}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + Math.floor(index / perDay));
  return `${day.toISOString().slice(0, 10)}T${TIMES[index % perDay]}`;
}

function pinFor(kind, slug) {
  const source = sheets.getPaletteSheetSource(kind, slug);
  const entry = findEntry(kind, slug);
  const rich = kind === "colorCombinations" ? richColorCombinations[slug] : undefined;
  if (!source || !entry) return null;

  const pagePath = `${sheets.paletteSheetPrefix[kind]}/${slug}`;
  // The image shows the first six palettes, so the description names those.
  const names = source.palettes.slice(0, 6).map((p) => p.name);
  const intro = rich?.description ?? entry.description;
  const description = clip(
    `${intro} Includes ${listNames(names)}. ${CLOSING[kind]}`,
    500,
  );
  const keywords = [...new Set([...(entry.keywords ?? []), ...BASE_KEYWORDS[kind]].map((k) => k.toLowerCase().trim()))].slice(0, 10);

  // Pinterest search is keyword-first, so combination Pins lead with "<a> and <b> Color Palette"
  // instead of the page's question title ("Do Blue and Orange Go Together?").
  const pair = slug
    .split("-and-")
    .map((part) => part.replace(/(^|-)([a-z])/g, (_, dash, c) => `${dash ? " " : ""}${c.toUpperCase()}`))
    .join(" and ");
  const count = source.palettes.slice(0, 6).length;
  const title = kind === "colorCombinations" ? `${pair} Color Palette: ${count} Palettes With Hex Codes` : source.title;

  return {
    kind,
    slug,
    title: clip(title, 100),
    mediaUrl: `${SITE}${sheets.paletteSheetPath(kind, slug)}`,
    board: BOARDS[kind],
    description,
    link: `${SITE}${pagePath}`,
    keywords: keywords.join(", "),
  };
}

// A /color-palettes/<tag> sheet: the tag's first six palettes. The description opens with the
// page's own intro (what the style or color is and where it's used), names the six palettes in
// the image and says how many more are on the page.
function pinForTag(slug) {
  const source = sheets.getLibraryPaletteSheetSource(slug);
  const tag = library.getLibraryTag(slug);
  if (!source || !tag) return null;

  const pagePath = library.colorPalettesPath(slug);
  const shown = source.palettes.slice(0, sheets.paletteSheetMax);
  const names = shown.map((p) => p.name);
  const label = tag.slug === "christmas" ? tag.name : tag.name.toLowerCase();
  const more = source.total > shown.length ? `all ${source.total} ${label} palettes` : `every ${label} palette`;
  // The intros use " - " as a dash: a pair in one sentence ("purples - often on near-black - for")
  // and "shades of pink - from light tints" read best with commas, "white mixed in - think baby
  // pink" with a colon.
  const intro = tag.intro
    .replace(/\s+-\s+([^.]*?)\s+-\s+/g, ", $1, ")
    .replace(/\s+-\s+(?=from )/g, ", ")
    .replace(/\s+-\s+/g, ": ")
    .replace(/\.?$/, ".");
  const description = clip(`${intro} Includes ${listNames(names)}. Tap through for ${more} and copy any hex code. Free on HueFlow.`, 500);
  const keywords = [...new Set([...library.getLibraryTagKeywords(tag), ...BASE_KEYWORDS.colorPalettes])].slice(0, 10);

  return {
    kind: "colorPalettes",
    slug,
    // Keyword-first like the combination Pins ("Pink Color Palette"), not the page title.
    title: clip(`${tag.name} Color Palette: ${shown.length} ${shown.length === 1 ? "Palette" : "Palettes"} With Hex Codes`, 100),
    mediaUrl: `${SITE}${sheets.libraryPaletteSheetPath(slug)}`,
    board: BOARDS.colorPalettes,
    description,
    link: `${SITE}${pagePath}`,
    keywords: keywords.join(", "),
  };
}

// ---- build ----
if (tagsOnly) {
  const rankTag = (pin) => {
    const i = FIRST_TAGS.indexOf(pin.slug);
    return i >= 0 ? i : FIRST_TAGS.length;
  };
  const pins = sheets
    .getLibraryPaletteSheetSlugs()
    .map(pinForTag)
    .filter(Boolean)
    .map((pin, i) => ({ pin, i }))
    .sort((a, b) => rankTag(a.pin) - rankTag(b.pin) || a.i - b.i)
    .map((x) => x.pin);
  writeCsv(pins);
  process.exit(0);
}

const industry = sheets.getPaletteSheetSlugs("bestColorsFor").map((slug) => pinFor("bestColorsFor", slug));
const combos = sheets.getPaletteSheetSlugs("colorCombinations").map((slug) => pinFor("colorCombinations", slug));
const all = [...industry, ...combos].filter(Boolean);

const rank = (pin) => {
  const i = FIRST.indexOf(pin.slug);
  return i >= 0 ? i : FIRST.length;
};
// Priority pages first, then two industry Pins for every combination Pin so both boards grow.
const first = all.filter((p) => rank(p) < FIRST.length).sort((a, b) => rank(a) - rank(b));
const restIndustry = all.filter((p) => rank(p) === FIRST.length && p.kind === "bestColorsFor");
const restCombos = all.filter((p) => rank(p) === FIRST.length && p.kind === "colorCombinations");
const ordered = [...first];
while (restIndustry.length || restCombos.length) {
  ordered.push(...restIndustry.splice(0, 2), ...restCombos.splice(0, 1));
}
writeCsv(ordered);

function writeCsv(ordered) {
  if (ordered.length > 200) throw new Error(`Pinterest takes at most 200 Pins per file, got ${ordered.length}`);

  const header = ["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"];
  const rows = ordered.map((pin, i) => [pin.title, pin.mediaUrl, pin.board, "", pin.description, pin.link, publishDate(i), pin.keywords]);
  const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";

  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, csv, "utf8");

  const last = publishDate(ordered.length - 1).slice(0, 10);
  console.log(`Wrote ${ordered.length} Pins to ${path.relative(root, out)} (${perDay} a day, ${start} to ${last}).`);
  for (const [kind, board] of Object.entries(BOARDS)) {
    const count = ordered.filter((p) => p.kind === kind).length;
    if (count) console.log(`  ${board}: ${count}`);
  }
}
