import { renderPaletteSheet } from "@/components/seo/palette-sheet-image";
import { colorPalettesPath } from "@/lib/palette-library";
import { getLibraryPaletteSheetSlugs, getLibraryPaletteSheetSource } from "@/lib/seo/palette-sheets";

// The tag's first six palettes in one PNG, built once at deploy time. Unknown tags 404 instead
// of drawing an image on the Worker, which the free plan's CPU limit can't afford.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getLibraryPaletteSheetSlugs().map((tag) => ({ tag }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const source = getLibraryPaletteSheetSource(tag);
  if (!source) return new Response("Not found", { status: 404 });
  return renderPaletteSheet({
    eyebrow: "Color palettes",
    title: source.title,
    palettes: source.palettes,
    path: colorPalettesPath(tag),
  });
}
