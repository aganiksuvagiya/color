import Link from "next/link";
import type { ReactNode } from "react";

import { CopyHex, CopyValueRows } from "@/components/seo/copy-value";
import { getContrastRatio } from "@/lib/accessibility";
import { formatCmyk, formatHsl, formatOklch, formatRgb, parseHex } from "@/lib/color-convert";
import type { SourceLink } from "@/lib/seo/content";

/** Building blocks of the /colors pages (color-page.tsx and violet-page.tsx). */

export const wrap = "mx-auto w-full max-w-[84rem] px-6 sm:px-8 lg:px-12";
export const section = "scroll-mt-28 border-t border-black/[0.07] py-14 sm:py-20";
export const h2 = "text-[1.9rem] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[2.4rem]";
export const lead = "text-[16px] leading-7 text-[#1c1712]/75";
/** Links take the page's accent, set as --accent on the page. */
export const textLink = "font-semibold text-[var(--accent)] underline decoration-black/20 underline-offset-4 transition hover:decoration-[var(--accent)]";

const WHITE = "#FFFFFF";
const DARK = "#1C1712";
const BLACK = "#000000";

/** Text color for small print on a swatch: white, the site's near-black, or pure black, whichever first reaches 4.5:1. */
export function inkOn(hex: string) {
  return [WHITE, DARK].find((ink) => getContrastRatio(ink, hex) >= 4.5) ?? BLACK;
}

/** A page's link color: its own color when that reads on white, else the site's orange. */
export function accentFor(hexes: string[]) {
  return hexes.find((hex) => getContrastRatio(hex, WHITE) >= 4.5) ?? "#c2410c";
}

export function ColorBreadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#1c1712]/65">
      <Link prefetch={false} href="/" className="transition hover:text-[#1c1712]">Home</Link>
      <span aria-hidden="true">/</span>
      <Link prefetch={false} href="/colors" className="transition hover:text-[#1c1712]">Colors</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
    </nav>
  );
}

/** "2026-12-21" -> "Dec 21, 2026", read as a calendar date so no time zone can shift the day. */
export function Updated({ iso }: { iso: string }) {
  const label = new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
  return (
    <p className="mt-3 text-[14px] text-[#1c1712]/65">
      Updated <time dateTime={iso}>{label}</time>
    </p>
  );
}

export type PanelColor = { name: string; hex: string; note?: string };

function codeRows(hex: string) {
  const rgb = parseHex(hex)!;
  return [
    { label: "RGB", value: formatRgb(rgb) },
    { label: "HSL", value: formatHsl(rgb) },
    { label: "CMYK", value: formatCmyk(rgb) },
    { label: "OKLCH", value: formatOklch(rgb) },
  ];
}

const panelColumns: Record<number, string> = { 2: "md:grid-cols-2", 3: "lg:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" };

/** Every code of the color as a full panel of that color, with its codes to copy. */
export function ColorPanels({ colors }: { colors: PanelColor[] }) {
  if (colors.length === 1) {
    const [{ name, hex, note }] = colors;
    const ink = inkOn(hex);
    return (
      <div className="grid gap-10 rounded-3xl p-6 ring-1 ring-inset ring-black/[0.08] sm:p-8 lg:min-h-[24rem] lg:grid-cols-2 lg:gap-16" style={{ backgroundColor: hex, color: ink }}>
        <div>
          <h3 className="text-[1.15rem] font-semibold">{name}</h3>
          {note && <p className="mt-1.5 max-w-[46ch] text-[15px] leading-6">{note}</p>}
        </div>
        <div className="self-end">
          <CopyHex name={name} hex={hex} ink={ink} />
          <div className="mt-5"><CopyValueRows name={name} rows={codeRows(hex)} ink={ink} /></div>
        </div>
      </div>
    );
  }

  return (
    // Panels share their rows (subgrid), so the HEX codes line up whatever the length of the notes.
    <div className={`grid overflow-hidden rounded-3xl ring-1 ring-black/[0.08] ${panelColumns[colors.length] ?? "md:grid-cols-2"}`}>
      {colors.map(({ name, hex, note }) => {
        const ink = inkOn(hex);
        return (
          <div key={hex} className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-0 p-6 sm:p-7" style={{ backgroundColor: hex, color: ink }}>
            <div className="pb-10 lg:pb-20">
              <h3 className="text-[1.15rem] font-semibold">{name}</h3>
              {note && <p className="mt-1.5 max-w-[34ch] text-[15px] leading-6">{note}</p>}
            </div>
            <div className="self-end pb-5"><CopyHex name={name} hex={hex} ink={ink} /></div>
            <CopyValueRows name={name} rows={codeRows(hex)} ink={ink} />
          </div>
        );
      })}
    </div>
  );
}

function TextSample({ color, background, children }: { color: string; background: string; children: string }) {
  const ratio = getContrastRatio(color, background);
  const verdict =
    ratio >= 7 ? { label: "Passes AAA", className: "text-[#15803d]" }
    : ratio >= 4.5 ? { label: "Passes AA", className: "text-[#15803d]" }
    : ratio >= 3 ? { label: "Large text only", className: "text-[#92400e]" }
    : { label: "Too low for text", className: "text-[#b91c1c]" };
  return (
    <div>
      <p className="flex h-20 items-center rounded-xl px-4 text-[16px] font-semibold ring-1 ring-black/[0.08]" style={{ color, backgroundColor: background }}>
        {children}
      </p>
      <p className="mt-2.5 flex flex-wrap items-baseline gap-x-2 text-[14px]">
        <span className="font-semibold tabular-nums">{ratio}:1</span>
        <span className={verdict.className}>{verdict.label}</span>
      </p>
    </div>
  );
}

const sampleColumns: Record<number, { outer: string; inner: string }> = {
  1: { outer: "", inner: "sm:grid-cols-3" },
  2: { outer: "lg:grid-cols-2", inner: "sm:grid-cols-3" },
  3: { outer: "lg:grid-cols-3", inner: "sm:grid-cols-3 lg:grid-cols-1" },
  4: { outer: "lg:grid-cols-4", inner: "sm:grid-cols-3 lg:grid-cols-1" },
};

/** Real text on each color, and each color as text on white, with the WCAG contrast. */
export function TextSamples({ colors, dark = { label: "Black text", hex: BLACK } }: { colors: PanelColor[]; dark?: { label: string; hex: string } }) {
  const columns = sampleColumns[colors.length] ?? sampleColumns[4];
  return (
    <div className={`mt-10 grid gap-12 lg:gap-8 ${columns.outer}`}>
      {colors.map(({ name, hex }) => (
        <div key={hex} className="min-w-0">
          <h3 className="text-[1.1rem] font-semibold">{name} <span className="font-mono text-[14px] font-normal text-[#1c1712]/70">{hex}</span></h3>
          <div className={`mt-4 grid gap-5 ${columns.inner}`}>
            <TextSample color={WHITE} background={hex}>White text</TextSample>
            <TextSample color={dark.hex} background={hex}>{dark.label}</TextSample>
            <TextSample color={hex} background={WHITE}>This color on white</TextSample>
          </div>
        </div>
      ))}
    </div>
  );
}

/** A section with its heading on the left and the text beside it. */
export function SplitSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-black/[0.07] py-10 sm:py-14">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <h2 className="text-balance text-[1.6rem] font-bold leading-[1.18] tracking-[-0.025em] sm:text-[1.9rem]">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Sources({ sources }: { sources: SourceLink[] }) {
  return (
    <p className="text-[14px] leading-7 text-[#1c1712]/70">
      Sources:{" "}
      {sources.map((source, i) => (
        <span key={source.href}>
          {i > 0 && ", "}
          <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]">{source.title}</a>
        </span>
      ))}
    </p>
  );
}
