import Link from "next/link";

import { getContrastRatio } from "@/lib/accessibility";
import { getClosestNamedColors } from "@/lib/color-names";
import { formatCmyk, formatHsl, formatRgb, parseHex } from "@/lib/color-convert";
import type { HexVariant, ResolvedContentEntry } from "@/lib/seo/content";
import type { PairColorBlindCheck } from "@/lib/seo/pair-colorblind";
import { ColorVariations } from "@/components/seo/color-variations";
import { CopyHexButton } from "@/components/seo/copy-hex-button";
import { EmbedPaletteButton } from "@/components/embed-palette-button";
import { IndustryPaletteCard } from "@/components/seo/industry-palette-card";
import { PaletteColorStrip } from "@/components/seo/palette-color-strip";
import { PairColorBlindSection } from "@/components/seo/pair-colorblind-section";
import { PaletteSheetFigure, type PaletteSheetFigureData } from "@/components/seo/palette-sheet-figure";
import { Breadcrumbs, Faq, SmallTitle, eyebrow } from "@/components/seo/page-ui";
import { Header } from "@/components/header";
import { colorPageHref, isIndexableColorHref } from "@/lib/seo/indexable-colors";

// Label ink on a swatch: solid white or solid near-black, whichever reads better. A
// brightness cut-off put white text on hot pink (#FF69B4, 2.65:1), and translucent inks
// dropped teal's labels to 3.9:1 although solid white reaches 4.77.
function swatchInk(hex: string) {
  if (getContrastRatio("#FFFFFF", hex) >= getContrastRatio("#1C1712", hex)) return "#FFFFFF";
  return getContrastRatio("#1C1712", hex) >= 4.5 ? "#1C1712" : "#000000";
}

function getSimilarColors(hex: string) {
  return getClosestNamedColors(hex, 5).map((color) => ({ hex: color.hex, slug: color.slug, name: color.name }));
}

function mixHex(from: string, to: string, t: number) {
  return "#" + [1, 3, 5].map((i) => {
    const a = parseInt(from.slice(i, i + 2), 16), b = parseInt(to.slice(i, i + 2), 16);
    return Math.round(a + (b - a) * t).toString(16).padStart(2, "0");
  }).join("").toUpperCase();
}

// The color itself, then 10% steps toward black, white or gray.
function getVariationRows(hex: string) {
  const steps = (to: string) => Array.from({ length: 9 }, (_, i) => mixHex(hex, to, i / 10));
  return [
    { label: "Shades", note: "mixed with black", colors: steps("#000000") },
    { label: "Tints", note: "mixed with white", colors: steps("#FFFFFF") },
    { label: "Tones", note: "mixed with gray", colors: steps("#808080") },
  ];
}

function HexVariantCard({ variant }: { variant: HexVariant }) {
  const rgb = parseHex(variant.hex);
  const rows = rgb
    ? [
        ["RGB", formatRgb(rgb)],
        ["HSL", formatHsl(rgb)],
        ["CMYK", formatCmyk(rgb)],
        ["Contrast", `${getContrastRatio(variant.hex, "#FFFFFF")}:1 on white · ${getContrastRatio(variant.hex, "#000000")}:1 on black`],
      ]
    : [];

  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
      <div className="h-16 border-b border-black/[0.06]" style={{ backgroundColor: variant.hex }} />
      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold">{variant.label}</p>
            <p className="font-mono text-[15px] font-semibold uppercase tracking-[0.06em] text-[#1c1712]/70">{variant.hex}</p>
          </div>
          <CopyHexButton hex={variant.hex} />
        </div>
        <dl className="mt-4 space-y-1 text-[13px]">
          {rows.map(([label, value]) => (
            <div key={label} className="flex gap-2">
              <dt className="w-16 shrink-0 font-semibold">{label}</dt>
              <dd className="min-w-0 break-words font-mono text-[#1c1712]/65">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[14px] leading-6 text-[#1c1712]/60">{variant.note}</p>
      </div>
    </div>
  );
}

type Breadcrumb = { name: string; href: string };

const relatedGroups = [
  { label: "Shades",                     match: "/shades-of-" },
  { label: "Palette library",            match: "/color-palettes/" },
  { label: "Related colors",             match: "/colors/" },
  { label: "Related color meanings",     match: "/color-meanings/" },
  // Without this group, related links to pairing pages were silently dropped from the sidebar.
  { label: "Color combinations",         match: "/color-combinations/" },
  { label: "Related color psychology",   match: "/color-psychology/" },
  { label: "Related palettes",           match: "/palettes/" },
  { label: "Related gradients",          match: "/gradients/" },
  { label: "Accessibility guides",       match: "/accessibility/" },
  { label: "Branding guides",            match: "/brand-colors/" },
  { label: "Tailwind guides",            match: "/tailwind/" },
  { label: "CSS guides",                 match: "/css-colors/" },
  { label: "Developer guides",           match: "/developer/" },
  { label: "Color tools",                match: "/tools/" },
  { label: "Colors by industry",         match: "/best-colors-for/" },
  { label: "Related articles",           match: "/" },
] as const;

const h2 = "text-[1.5rem] font-semibold leading-tight tracking-[-0.025em]";
const body = "text-[16px] leading-8 text-[#1c1712]/70";
const block = "border-t border-black/[0.07] py-10 first:border-t-0 first:pt-0";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-[15px] leading-7 text-[#1c1712]/70">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c2410c]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

// "2026-11-25" -> "Nov 25, 2026", read as a calendar date so no time zone can shift the day.
function formatUpdated(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
}

export function ContentPageView({
  entry,
  breadcrumbs,
  answerLabel = "Direct answer",
  updated,
  paletteSheet,
  colorBlindCheck,
}: {
  entry: ResolvedContentEntry;
  breadcrumbs: Breadcrumb[];
  answerLabel?: string;
  /** YYYY-MM-DD of the last real content change; shown only when known. */
  updated?: string;
  /** The prerendered PNG of this page's palettes (industry and combination pages). */
  paletteSheet?: PaletteSheetFigureData;
  /** Color-combination pages: how the pair and its palettes look with color blindness. */
  colorBlindCheck?: PairColorBlindCheck;
}) {
  const hexFact      = entry.quickFacts.find((f) => f.label === "Hex");
  const originalHex  = hexFact?.value ?? null;
  const light        = originalHex ? swatchInk(originalHex) !== "#FFFFFF" : false;
  // Names used for more than one code (azure #007FFF vs #F0FFFF) show every code; the first leads.
  const variants     = entry.hexVariants?.length ? entry.hexVariants : null;
  const primaryHex   = variants ? variants[0].hex : originalHex;
  const similarColors = variants
    ? getSimilarColors(variants[0].hex)
    : originalHex
    ? [
        // The page's own color leads the strip. It isn't a link: /colors/<its hex> is only an
        // alias of this page (or a 404 for unnamed hex codes).
        { hex: originalHex, slug: null, name: entry.quickFacts.find(f => f.label === "Closest named color")?.value ?? originalHex },
        ...getSimilarColors(originalHex),
      ]
    : [];

  // Pages with hexVariants list each code's values in the cards at the top instead.
  const showQuickFacts = entry.quickFacts.length > 0 && !variants;

  // Links to noindexed template color pages are left out (2026-12-09).
  const relatedLinks = entry.relatedLinks.filter((link) => isIndexableColorHref(link.href));
  const groupedLinks = relatedGroups
    .map((group) => ({
      label: group.label,
      links: group.match === "/"
        ? relatedLinks.filter((link) =>
            ["/guides/", "/explainers/", "/comparisons/", "/faqs/", "/resources/", "/blog"].some((p) => link.href.startsWith(p))
          )
        : relatedLinks.filter((link) => link.href.startsWith(group.match)),
    }))
    .filter((g) => g.links.length > 0);

  return (
    <main className="min-h-screen bg-white text-[#1c1712]">
      <Header />

      {/* ── Header ── */}
      <section className="w-full px-6 pb-12 pt-28 sm:px-8 lg:px-12">
        <Breadcrumbs items={breadcrumbs.map((b) => ({ title: b.name, href: b.href }))} />

        {variants ? (
          // Four codes don't fit side by side on a phone (the hex gets cut off), so they
          // go 2x2 there and back to one row from the sm breakpoint.
          <div className={`mt-8 min-h-[11rem] overflow-hidden rounded-2xl ring-1 ring-black/[0.07] sm:flex sm:min-h-[14rem] ${variants.length >= 4 ? "grid grid-cols-2" : "flex"}`}>
            {variants.map((v) => {
              const ink = swatchInk(v.hex);
              return (
                <div key={v.hex} className="flex min-w-0 flex-1 flex-col justify-end p-4 sm:p-6" style={{ backgroundColor: v.hex }}>
                  <span className="font-mono text-base font-semibold uppercase tracking-[0.06em] sm:text-xl" style={{ color: ink }}>{v.hex}</span>
                  <span className="mt-1 text-[12px] leading-4 sm:text-[13px]" style={{ color: ink }}>{v.label}</span>
                </div>
              );
            })}
          </div>
        ) : originalHex && (
          <div
            className="mt-8 flex min-h-[11rem] flex-col justify-end rounded-2xl p-5 ring-1 ring-black/[0.07] sm:min-h-[14rem] sm:p-6"
            style={{ backgroundColor: originalHex }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xl font-semibold uppercase tracking-[0.08em]" style={{ color: swatchInk(originalHex) }}>
                {originalHex.toUpperCase()}
              </span>
              <CopyHexButton hex={originalHex} tone={light ? "dark" : "light"} />
            </div>
          </div>
        )}

        <h1 className="mt-8 max-w-5xl text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">{entry.title}</h1>
        <p className="mt-5 max-w-4xl text-[16px] leading-7 text-[#1c1712]/60">{entry.description}</p>
        {updated && (
          <p className="mt-3 text-[14px] text-[#1c1712]/60">
            Updated <time dateTime={updated}>{formatUpdated(updated)}</time>
          </p>
        )}

        {variants && (
          <div className="mt-10">
            <SmallTitle>Hex codes</SmallTitle>
            <div className={`grid gap-4 ${variants.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : variants.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
              {variants.map((v) => <HexVariantCard key={v.hex} variant={v} />)}
            </div>
          </div>
        )}

        {entry.paletteColors && entry.paletteColors.length > 0 && (
          <div className="mt-10">
            <SmallTitle>{originalHex ? "Palette colors" : "Color shades"}</SmallTitle>
            <PaletteColorStrip colors={entry.paletteColors} linkToColors={!originalHex} />
          </div>
        )}

        {similarColors.length > 0 && (
          <div className="mt-10">
            <SmallTitle>Similar colors</SmallTitle>
            <div className="flex h-24 w-full overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
              {similarColors.map((c) => {
                const pill = (
                  <span className="absolute inset-x-0 bottom-2.5 flex justify-center px-1">
                    <span className="max-w-full truncate whitespace-nowrap rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover/swatch:opacity-100">
                      {c.hex.toUpperCase()} · {c.name}
                    </span>
                  </span>
                );
                const swatch = "group/swatch relative min-w-0 flex-1 transition-[flex] duration-300 hover:z-10 hover:flex-[2.4]";
                return c.slug && colorPageHref(c.slug) ? (
                  <Link prefetch={false} key={c.hex} href={`/colors/${c.slug}`} className={swatch} style={{ backgroundColor: c.hex }} title={`${c.name} ${c.hex.toUpperCase()}`}>
                    {pill}
                  </Link>
                ) : (
                  <div key={c.hex} className={swatch} style={{ backgroundColor: c.hex }} title={`${c.name} ${c.hex.toUpperCase()}`}>
                    {pill}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-12 max-w-4xl">
          <p className={eyebrow}>{answerLabel}</p>
          <p className="hub-answer mt-3 text-[1.2rem] font-medium leading-9 tracking-[-0.01em]">{entry.answer}</p>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="border-t border-black/[0.06]">
        <div className="grid w-full gap-12 px-6 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:px-12">
          {/* Article */}
          <article className="min-w-0 max-w-4xl">
            {entry.palettes && entry.palettes.length > 0 && (
              <div className={block}>
                <h2 className={h2}>{entry.palettes.length} Ready-to-Use Color Palettes</h2>
                <p className="mt-2 text-[15px] leading-7 text-[#1c1712]/60">
                  {entry.palettes.some((palette) => palette.roles)
                    ? "Each palette is shown on a sample website, with the job of every color and its WCAG contrast. Click any swatch to copy its hex code."
                    : "Click any swatch to copy its hex code."}
                </p>
                <div className="mt-8 space-y-6">
                  {entry.palettes.map((palette) => palette.roles ? (
                    <IndustryPaletteCard key={palette.name} palette={palette} roles={palette.roles} copy={entry.palettePreview} />
                  ) : (
                    <div key={palette.name} className="rounded-2xl p-5 ring-1 ring-black/[0.07] sm:p-6">
                      <h3 className="text-[1.05rem] font-semibold">{palette.name}</h3>
                      <p className="mb-4 text-[14px] text-[#1c1712]/60">{palette.useCase}</p>
                      <PaletteColorStrip colors={palette.colors} />
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <p className="font-mono text-[12px] uppercase tracking-wide text-[#1c1712]/60">{palette.colors.join(" · ")}</p>
                        <EmbedPaletteButton name={palette.name} colors={palette.colors} variant="text" />
                      </div>
                      <p className="mt-2 text-[15px] leading-7 text-[#1c1712]/65">{palette.note}</p>
                    </div>
                  ))}
                </div>
                {paletteSheet && <PaletteSheetFigure sheet={paletteSheet} className="mt-8" />}
              </div>
            )}

            {colorBlindCheck && (
              <div className={block}>
                <PairColorBlindSection check={colorBlindCheck} headingClassName={h2} />
              </div>
            )}

            {(entry.keyTakeaways.length > 0 || showQuickFacts) && (
            <div className={block}>
              <h2 className={h2}>{entry.keyTakeaways.length > 0 ? "Key Takeaways" : "Quick Facts"}</h2>
              {entry.keyTakeaways.length > 0 && (
                <div className="mt-5">
                  <Bullets items={entry.keyTakeaways} />
                </div>
              )}
              {showQuickFacts && (
                <dl className="mt-7 grid gap-x-8 gap-y-1 rounded-2xl p-5 ring-1 ring-black/[0.07] sm:grid-cols-2">
                  {entry.quickFacts.map((fact) => (
                    <div key={fact.label} className="flex items-baseline gap-2 border-b border-black/[0.05] py-2 text-[14px] last:border-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-0">
                      <dt className="shrink-0 font-semibold">{fact.label}:</dt>
                      <dd className="min-w-0 break-words text-[#1c1712]/65">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            )}

            {entry.dataTable && (
              <div className={block}>
                <h2 className={h2}>{entry.dataTable.title}</h2>
                {entry.dataTable.intro && <p className="mt-2 text-[15px] leading-7 text-[#1c1712]/60">{entry.dataTable.intro}</p>}
                <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-black/[0.07]">
                  <table className="w-full min-w-[560px] text-left">
                    <thead>
                      <tr className="border-b border-black/[0.07] bg-[#fafafa]">
                        {entry.dataTable.columns.map((column) => (
                          <th key={column} scope="col" className="px-4 py-3 text-[12px] font-semibold text-[#1c1712]/60">{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {entry.dataTable.rows.map(({ hex, cells: [first, ...rest] }) => (
                        <tr key={first}>
                          <th scope="row" className="px-4 py-3 text-[14px] font-semibold">
                            <span className="flex items-center gap-2.5">
                              {hex && <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-inset ring-black/15" style={{ backgroundColor: hex }} aria-hidden="true" />}
                              {first}
                            </span>
                          </th>
                          {rest.map((cell, i) => (
                            <td key={i} className="px-4 py-3 text-[14px] tabular-nums text-[#1c1712]/65">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {entry.dataTable.note && <p className="mt-3 text-[14px] leading-6 text-[#1c1712]/60">{entry.dataTable.note}</p>}
              </div>
            )}

            {entry.expertSummary && !entry.authoredOnly && (
            <div className={block}>
              <h2 className={h2}>{entry.expertSummary.title}</h2>
              <p className={`${body} mt-4`}>{entry.expertSummary.body}</p>
            </div>
            )}

            {entry.definitions.length > 0 && !entry.authoredOnly && (
            <div className={block}>
              <h2 className={h2}>Core Definitions</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {entry.definitions.map((item) => (
                  <div key={item.term} className="rounded-xl p-5 ring-1 ring-black/[0.07]">
                    <h3 className="text-[15px] font-semibold">{item.term}</h3>
                    <p className="mt-1.5 text-[14px] leading-6 text-[#1c1712]/65">{item.definition}</p>
                  </div>
                ))}
              </div>
            </div>
            )}

            {entry.prosCons && !entry.authoredOnly && (
            <div className={block}>
              <h2 className={h2}>Pros &amp; Cons</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
                  <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-emerald-700">Pros</p>
                  <ul className="space-y-3">
                    {entry.prosCons.pros.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] leading-6 text-[#1c1712]/70">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700" aria-hidden="true">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] leading-6 text-[#1c1712]/60">
                    <strong className="font-semibold text-[#1c1712]/60">Note:</strong> Consider your use case before applying.
                  </p>
                </div>
                <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
                  <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-red-700">Cons</p>
                  <ul className="space-y-3">
                    {entry.prosCons.cons.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] leading-6 text-[#1c1712]/70">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-[11px] font-bold text-red-600" aria-hidden="true">✕</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            )}

            {entry.aiSections.length > 0 && (
              <div className={block}>
                <div className="space-y-7">
                  {entry.aiSections.map((section) => (
                    <div key={section.title}>
                      <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">{section.title}</h3>
                      <p className={`${body} mt-2`}>{section.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {entry.sections.map((section, si) => (
              <div key={section.title} className={block}>
                <h2 className={h2}>
                  <span className="mr-3 text-[#c2410c]">{String(si + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <p className={`${body} mt-4`}>{section.body}</p>
              </div>
            ))}

            {variants && primaryHex && (
              <div className={block}>
                <h2 className={h2}>Shades, tints and tones of {primaryHex.toUpperCase()}</h2>
                <p className="mt-2 text-[15px] leading-7 text-[#1c1712]/60">Each row starts with {primaryHex.toUpperCase()} and moves 10% at a time toward black, white or gray. Click a swatch to copy its hex code.</p>
                <ColorVariations rows={getVariationRows(primaryHex)} />
              </div>
            )}

            {entry.comparisonRows && !entry.authoredOnly && (
              <div className={block}>
                <h2 className={h2}>Comparison</h2>
                <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-black/[0.07]">
                  <table className="w-full min-w-[640px] text-left">
                    <thead>
                      <tr className="border-b border-black/[0.07] bg-[#fafafa]">
                        {["Option","Best for","Strengths","Watchouts"].map(h => (
                          <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1c1712]/60">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {entry.comparisonRows.map((row) => (
                        <tr key={row.label}>
                          <td className="px-4 py-3 text-[14px] font-semibold">{row.label}</td>
                          <td className="px-4 py-3 text-[14px] text-[#1c1712]/65">{row.bestFor}</td>
                          <td className="px-4 py-3 text-[14px] text-[#1c1712]/65">{row.strengths}</td>
                          <td className="px-4 py-3 text-[14px] text-[#1c1712]/65">{row.watchouts}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {entry.examples && !entry.authoredOnly && (
              <div className={block}>
                <h2 className={h2}>Examples</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {entry.examples.map((example) => (
                    <div key={example.title} className="rounded-xl p-5 ring-1 ring-black/[0.07]">
                      <h3 className="text-[15px] font-semibold">{example.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-6 text-[#1c1712]/65">{example.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {entry.citationBlocks.length > 0 && (
              <div className={block}>
                <h2 className={h2}>Key Quotes</h2>
                <div className="mt-6 space-y-5">
                  {entry.citationBlocks.map((quote) => (
                    <blockquote key={quote} className="border-l-2 border-[#c2410c] pl-5 text-[15px] italic leading-7 text-[#1c1712]/65">
                      {quote}
                    </blockquote>
                  ))}
                </div>
              </div>
            )}

            <div className={block}>
              <p className={eyebrow}>FAQ</p>
              <h2 className={`${h2} mt-2`}>Frequently Asked Questions</h2>
              <div className="mt-6">
                <Faq items={entry.faq} />
              </div>
            </div>

            {entry.sources && entry.sources.length > 0 && (
              <div className={block}>
                <h2 className={h2}>Sources</h2>
                <ul className="mt-4 space-y-2">
                  {entry.sources.map((source) => (
                    <li key={source.href} className="text-[15px] leading-7">
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-[#c2410c] underline-offset-4 hover:underline">
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-8 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
            {entry.entityRelations.length > 0 && (
              <div>
                <SmallTitle>Related concepts</SmallTitle>
                <div className="space-y-3">
                  {entry.entityRelations.map((rel) => (
                    <p key={`${rel.entity}-${rel.connectedTo}`} className="text-[14px] leading-6 text-[#1c1712]/65">
                      <strong className="font-semibold text-[#1c1712]">{rel.entity}</strong>{" "}
                      {rel.relationship}{" "}
                      <strong className="font-semibold text-[#1c1712]">{rel.connectedTo}</strong>
                    </p>
                  ))}
                </div>
              </div>
            )}

            {primaryHex && (
              <div>
                <SmallTitle>Use {primaryHex.toUpperCase()}</SmallTitle>
                <ul className="space-y-1">
                  {[
                    { title: "Convert HEX to RGB", href: "/hex-to-rgb" },
                    { title: "Convert HEX to HSL", href: "/hex-to-hsl" },
                    { title: "Convert HEX to CMYK", href: "/hex-to-cmyk" },
                    { title: "Convert HEX to OKLCH", href: "/hex-to-oklch" },
                    { title: "Check text contrast", href: "/tools/contrast" },
                    { title: "Find a color name", href: "/color-name-finder" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href} className="group flex items-start justify-between gap-3 rounded-lg px-3 py-2 text-[14px] leading-5 text-[#1c1712]/70 transition hover:bg-[#1c1712]/[0.04] hover:text-[#1c1712]">
                        {link.title}
                        <span className="shrink-0 text-[#1c1712]/60 transition group-hover:translate-x-0.5 group-hover:text-[#c2410c]" aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {groupedLinks.map((group) => (
              <div key={group.label}>
                <SmallTitle>{group.label}</SmallTitle>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href} className="group flex items-start justify-between gap-3 rounded-lg px-3 py-2 text-[14px] leading-5 text-[#1c1712]/70 transition hover:bg-[#1c1712]/[0.04] hover:text-[#c2410c]">
                        {link.title}
                        <span className="shrink-0 text-[#1c1712]/60 transition group-hover:translate-x-0.5 group-hover:text-[#c2410c]" aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </main>
  );
}
