// Which /colors/<name> and /color-meanings/<name> pages are indexable, as plain slug lists with
// no imports, so client components can check before they link to a color page.
//
// Most of the 140 named-color pages are generated templates and stay noindex (owner decisions,
// 2026-10-24 and 2026-11-01). Linking to them from indexable pages spent Google's slow recrawl
// on pages it is told not to index, so links go only to the pages below (2026-12-09).
//
// content.ts checks these lists against richColorPages, richColorMeanings and its own base-hue
// entries when it loads, so a rewrite added there without its slug here fails the build.

import { isRedirectedColorMeaning } from "./color-redirects";

/** The 13 base hues with hand-written sections in content.ts (`colors`). */
export const baseHueSlugs = [
  "blue", "green", "red", "purple", "black", "orange", "yellow", "pink", "teal", "gray", "white", "brown", "azure",
];

/** Keys of richColorPages (color-pages-rich.ts): full /colors rewrites. */
export const richColorPageSlugs = [
  "alice-blue", "azure", "beige", "bisque", "blue", "camel", "coral", "crimson", "cyan", "dodger-blue", "forest-green",
  "gold", "hot-pink", "indigo", "ivory", "lavender", "light-gray", "light-yellow", "lime", "linen", "magenta", "maroon",
  "navy", "olive", "red", "saddle-brown", "silver", "tan", "teal", "turquoise", "violet", "wheat", "white", "yellow",
];

/** Keys of richColorMeanings (color-meanings-rich.ts): full /color-meanings rewrites. */
export const richColorMeaningSlugs = [
  "azure", "beige", "black", "blue", "brown", "coral", "gold", "gray", "green", "indigo", "lavender", "magenta", "maroon",
  "navy", "olive", "orange", "pink", "purple", "red", "silver", "teal", "turquoise", "violet", "white", "yellow",
];

/** Template /colors pages kept indexable because they have search demand and are next in line for a rewrite. */
export const colorPagesNextToRewrite = [
  // Had Search Console queries in Aug-Oct 2026.
  "lime-green", "medium-sea-green",
  // 10+ impressions or a click in Search Console, Jun 23-Oct 29 2026.
  "dark-orange", "medium-blue", "royal-blue", "dark-sea-green", "dark-goldenrod", "orange-red",
  "dark-gray",
];

const indexableColorPages = new Set([...baseHueSlugs, ...richColorPageSlugs, ...colorPagesNextToRewrite]);
const indexableColorMeanings = new Set([...baseHueSlugs, ...richColorMeaningSlugs]);

export function isColorPageIndexable(slug: string): boolean {
  return indexableColorPages.has(slug);
}

export function isColorMeaningIndexable(slug: string): boolean {
  return indexableColorMeanings.has(slug);
}

/** Every indexable /colors slug. */
export function getIndexableColorPageSlugs(): string[] {
  return [...indexableColorPages];
}

/** Link target for a named color, or null when its page is noindexed (show the swatch without a link). */
export function colorPageHref(slug: string): string | null {
  return isColorPageIndexable(slug) ? `/colors/${slug}` : null;
}

/** Link target for a color meaning, or null when that page is noindexed or redirected. */
export function colorMeaningHref(slug: string): string | null {
  return isColorMeaningIndexable(slug) && !isRedirectedColorMeaning(slug) ? `/color-meanings/${slug}` : null;
}

/** False for a link to a noindexed /colors or /color-meanings page; true for every other href. */
export function isIndexableColorHref(href: string): boolean {
  const color = /^\/colors\/([a-z0-9-]+)\/?$/.exec(href);
  if (color) return isColorPageIndexable(color[1]);
  const meaning = /^\/color-meanings\/([a-z0-9-]+)\/?$/.exec(href);
  if (meaning) return colorMeaningHref(meaning[1]) !== null;
  return true;
}
