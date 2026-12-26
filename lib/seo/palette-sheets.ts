import { colorPalettesPath, getLibraryTag, getLibraryTags, getPalettesForTag } from "@/lib/palette-library";
import { richColorCombinations } from "@/lib/seo/color-combinations-rich";
import { findEntry, getCollection, type ReadyPalette } from "@/lib/seo/content";

// The pages that get a palette sheet (components/seo/palette-sheet-image.tsx): industry and
// color-combination pages with ready-made palettes, and the /color-palettes/<tag> library pages.
// The page and its image read the same palettes from here, so they can't drift apart.

export type PaletteSheetKind = "bestColorsFor" | "colorCombinations";

/** What a sheet draws for each palette. */
export type SheetPalette = Pick<ReadyPalette, "name" | "colors">;

/** A sheet shows at most this many palettes; more would make the hex labels too small to read. */
export const paletteSheetMax = 6;

export const paletteSheetPrefix: Record<PaletteSheetKind, string> = {
  bestColorsFor: "/best-colors-for",
  colorCombinations: "/color-combinations",
};

export function getPaletteSheetSource(kind: PaletteSheetKind, slug: string): { title: string; palettes: ReadyPalette[] } | undefined {
  const base = findEntry(kind, slug);
  if (!base) return undefined;
  // Hand-written pairs replace the template's title and palettes on the page, so here too.
  const rich = kind === "colorCombinations" ? richColorCombinations[slug] : undefined;
  const palettes = rich?.palettes ?? base.palettes ?? [];
  return palettes.length ? { title: rich?.title ?? base.title, palettes } : undefined;
}

export function getPaletteSheetSlugs(kind: PaletteSheetKind): string[] {
  return getCollection(kind)
    .map((entry) => entry.slug)
    .filter((slug) => getPaletteSheetSource(kind, slug));
}

export function paletteSheetPath(kind: PaletteSheetKind, slug: string) {
  return `${paletteSheetPrefix[kind]}/${slug}/palettes.png`;
}

// ---- /color-palettes/<tag> ----
// A tag can hold 20+ palettes, so its sheet shows the first six the page shows (the ones where
// the color dominates most) and says how many it shows rather than the page's total.

export function getLibraryPaletteSheetSource(tag: string): { name: string; title: string; palettes: SheetPalette[]; total: number } | undefined {
  const libraryTag = getLibraryTag(tag);
  if (!libraryTag) return undefined;
  const palettes = getPalettesForTag(libraryTag.slug);
  if (!palettes.length) return undefined;
  const shown = Math.min(palettes.length, paletteSheetMax);
  return {
    name: libraryTag.name,
    title: `${libraryTag.name} Color Palettes: ${shown} ${shown === 1 ? "Palette" : "Palettes"} With Hex Codes`,
    palettes,
    total: palettes.length,
  };
}

export function getLibraryPaletteSheetSlugs(): string[] {
  return getLibraryTags()
    .map((tag) => tag.slug)
    .filter((slug) => getLibraryPaletteSheetSource(slug));
}

export function libraryPaletteSheetPath(tag: string) {
  return `${colorPalettesPath(tag)}/palettes.png`;
}
