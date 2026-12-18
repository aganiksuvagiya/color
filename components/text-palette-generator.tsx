"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Header } from "./header";
import { SwatchStrip, useCopy } from "@/components/seo/swatch-strip";
import { ToolPageSections } from "@/components/seo/tool-page-sections";
import { getContrastRatio, getWcagLevel } from "@/lib/accessibility";
import { toolPageContent } from "@/lib/seo/tool-pages";
import { buttonLabelColor, colorOf } from "@/lib/text-palettes/finish";
import { textPalette } from "@/lib/text-palettes/palette";
import {
  cleanPrompt,
  MAX_PROMPT_LENGTH,
  PALETTE_STYLE_IDS,
  PALETTE_STYLES,
  ROLE_INFO,
  type PaletteStyle,
  type TextPalette,
} from "@/lib/text-palettes/styles";

const EXAMPLES = [
  "Premium luxury real estate website",
  "Organic coffee shop",
  "Kids coding school",
  "Fintech app for students",
  "Yoga studio in Bali",
  "Dark navy and gold law firm",
];

const STYLE_LABEL = Object.fromEntries(PALETTE_STYLES.map((s) => [s.id, s.label])) as Record<PaletteStyle, string>;

function SparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" fill="currentColor" />
    </svg>
  );
}

function SmallButton({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  if (href) {
    return (
      <Link prefetch={false} href={href} className="inline-flex items-center rounded-full bg-[#1c1712] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition hover:bg-[#c2410c]">
        {children}
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1c1712]/75 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
    >
      {children}
    </button>
  );
}

/** A small mock web page painted with the palette, so each role is seen where it's used. */
function SitePreview({ palette }: { palette: TextPalette }) {
  const bg = colorOf(palette, "background");
  const surface = colorOf(palette, "surface");
  const text = colorOf(palette, "text");
  const primary = colorOf(palette, "primary");
  const accent = colorOf(palette, "accent");

  return (
    <div className="flex h-48 flex-col px-5 py-4" style={{ backgroundColor: bg, color: text }} aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[12px] font-bold">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: primary }} />
          Your brand
        </span>
        <span className="flex gap-3 text-[10px] opacity-70">
          <span>About</span>
          <span>Work</span>
          <span>Contact</span>
        </span>
      </div>
      <div className="mt-4 grid flex-1 grid-cols-[1.35fr_1fr] gap-4">
        <div className="min-w-0">
          <span className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ backgroundColor: accent, color: buttonLabelColor(palette, accent) }}>
            New
          </span>
          <p className="mt-2 line-clamp-2 text-[17px] font-bold leading-[1.15] tracking-[-0.01em]">{palette.name}</p>
          <p className="mt-1.5 line-clamp-2 text-[10.5px] leading-snug opacity-75">Readable body text sits on the background in this color.</p>
          <span className="mt-3 inline-block rounded-md px-3 py-1.5 text-[10.5px] font-bold" style={{ backgroundColor: primary, color: buttonLabelColor(palette, primary) }}>
            Get started
          </span>
        </div>
        <div className="flex flex-col gap-2 rounded-lg p-3" style={{ backgroundColor: surface }}>
          <span className="h-2 w-3/4 rounded-full opacity-80" style={{ backgroundColor: text }} />
          <span className="h-1.5 w-full rounded-full opacity-40" style={{ backgroundColor: text }} />
          <span className="h-1.5 w-5/6 rounded-full opacity-40" style={{ backgroundColor: text }} />
          <span className="mt-auto flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full" style={{ backgroundColor: primary }} />
            <span className="h-4 w-4 rounded-full" style={{ backgroundColor: accent }} />
          </span>
        </div>
      </div>
    </div>
  );
}

function PaletteCard({ palette, copied, onCopy }: { palette: TextPalette; copied: string | null; onCopy: (value: string) => void }) {
  const hexes = palette.colors.map((c) => c.hex);
  const allHex = hexes.join(", ");
  const css = `:root {\n${palette.colors.map((c) => `  --color-${c.role}: ${c.hex};`).join("\n")}\n}`;
  const generatorOrder = ["background", "surface", "primary", "accent", "text"] as const;
  const generatorHref = `/generator?label=${encodeURIComponent(palette.name)}&c=${generatorOrder.map((role) => colorOf(palette, role).slice(1)).join("-")}`;
  const textRatio = getContrastRatio(colorOf(palette, "text"), colorOf(palette, "background"));

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.08]">
      <SitePreview palette={palette} />
      <SwatchStrip colors={hexes} height="h-12" copied={copied} onCopy={onCopy} />
      <div className="flex flex-1 flex-col p-5">
        <span className="self-start rounded-full bg-[#1c1712]/[0.06] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1c1712]/70">
          {STYLE_LABEL[palette.style]}
        </span>
        <h3 className="mt-3 text-[19px] font-bold tracking-[-0.01em]">{palette.name}</h3>
        <p className="mt-1 text-[14px] leading-6 text-[#1c1712]/65">{palette.description}</p>

        <ul className="mt-4 divide-y divide-black/[0.06] rounded-xl ring-1 ring-black/[0.07]">
          {palette.colors.map((c) => (
            <li key={c.role} className="flex items-center gap-3 px-3 py-2">
              <span className="h-7 w-7 shrink-0 rounded-md ring-1 ring-black/10" style={{ backgroundColor: c.hex }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-semibold">{ROLE_INFO[c.role].label}</span>
                <span className="block truncate text-[11.5px] text-[#1c1712]/55">{ROLE_INFO[c.role].use}</span>
              </span>
              <button
                type="button"
                onClick={() => onCopy(c.hex)}
                className="rounded-md px-2 py-1 font-mono text-[12.5px] font-semibold text-[#1c1712]/75 transition hover:bg-black/[0.05] hover:text-[#1c1712]"
                aria-label={`Copy ${ROLE_INFO[c.role].label} color ${c.hex}`}
              >
                {copied === c.hex ? "✓ Copied" : c.hex}
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-3 text-[12.5px] text-[#1c1712]/60">
          Text on background: <span className="font-semibold text-[#1c1712]/80">{(Math.floor(textRatio * 100) / 100).toFixed(2)}:1</span> · WCAG {getWcagLevel(textRatio)}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <SmallButton onClick={() => onCopy(allHex)}>{copied === allHex ? "✓ Copied" : "Copy HEX"}</SmallButton>
          <SmallButton onClick={() => onCopy(css)}>{copied === css ? "✓ Copied" : "Copy CSS"}</SmallButton>
          <SmallButton href={generatorHref}>Open in generator →</SmallButton>
        </div>
      </div>
    </article>
  );
}

export function TextPaletteGenerator() {
  const [prompt, setPrompt] = useState("");
  const [styles, setStyles] = useState<PaletteStyle[]>(PALETTE_STYLE_IDS);
  const [palettes, setPalettes] = useState<TextPalette[]>([]);
  const [subject, setSubject] = useState("");
  const [variation, setVariation] = useState(0);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { copied, copy } = useCopy();

  function generate(text: string, nextVariation = 0) {
    const clean = cleanPrompt(text);
    if (clean.length < 2) {
      setError("Describe your brand, website or mood in a few words.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setSubject(clean);
    setVariation(nextVariation);
    setPalettes(styles.map((style) => textPalette(clean, style, nextVariation)));

    const share = new URL(window.location.href);
    share.searchParams.set("q", clean);
    window.history.replaceState(null, "", share);
  }

  // A shared link (?q=...) shows its palettes straight away.
  useEffect(() => {
    const initial = cleanPrompt(new URLSearchParams(window.location.search).get("q") ?? "");
    if (initial.length >= 2) {
      setPrompt(initial);
      setSubject(initial);
      setPalettes(PALETTE_STYLE_IDS.map((style) => textPalette(initial, style)));
    }
  }, []);

  function toggleStyle(style: PaletteStyle) {
    setStyles((current) => {
      if (current.includes(style)) return current.length === 1 ? current : current.filter((s) => s !== style);
      return PALETTE_STYLE_IDS.filter((s) => s === style || current.includes(s));
    });
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    generate(prompt);
  }

  return (
    <div className="min-h-screen bg-white text-[#1c1712]">
      <Header />

      <main>
        <section className="w-full px-6 pb-8 pt-28 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#1c1712]/60">
            <Link prefetch={false} href="/" className="transition hover:text-[#1c1712]/70">Home</Link>
            <span className="text-[#1c1712]/20">/</span>
            <Link prefetch={false} href="/tools" className="transition hover:text-[#1c1712]/70">Tools</Link>
            <span className="text-[#1c1712]/20">/</span>
            <span className="text-[#1c1712]/60">Text to Color Palette</span>
          </nav>
          <h1 className="mt-8 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">Text to Color Palette Generator</h1>
          <p className="hub-description mt-5 max-w-3xl text-[16px] leading-7 text-[#1c1712]/60">
            <span className="font-semibold text-[#1c1712]/80">Describe your brand or website in a few words.</span> Get six website palettes, one each in a minimal,
            luxury, modern, corporate, playful and elegant style, with background, text, button and accent colors ready to copy. Free, no signup.
          </p>
        </section>

        <section className="border-t border-black/[0.06]">
          <div className={`w-full px-6 pt-8 sm:px-8 lg:px-12 ${palettes.length ? "pb-2" : "pb-12"}`}>
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 rounded-full border border-black/[0.12] bg-white p-2 pl-6 text-[#1c1712]/60 shadow-[0_2px_16px_rgba(28,23,18,0.06)] transition focus-within:border-[#1c1712] focus-within:shadow-[0_4px_24px_rgba(28,23,18,0.12)]"
            >
              <SparkIcon />
              <input
                ref={inputRef}
                type="text"
                autoComplete="off"
                value={prompt}
                maxLength={MAX_PROMPT_LENGTH}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Premium luxury real estate website"
                aria-label="Describe your brand, website or mood"
                className="h-12 min-w-0 flex-1 bg-transparent px-1 text-[17px] text-[#1c1712] outline-none placeholder:text-[#1c1712]/60"
              />
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#1c1712] px-6 text-[15px] font-semibold text-white transition hover:bg-[#c2410c] sm:px-8"
              >
                <span className="sm:hidden">Generate</span>
                <span className="hidden sm:inline">Generate palettes</span>
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 pl-2" role="group" aria-label="Palette styles">
              <span className="mr-1 text-[13px] text-[#1c1712]/60">Styles</span>
              {PALETTE_STYLES.map((s) => {
                const on = styles.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    title={s.hint}
                    onClick={() => toggleStyle(s.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                      on ? "bg-[#1c1712] text-white hover:bg-[#3a3128]" : "bg-white text-[#1c1712]/60 ring-1 ring-black/10 hover:text-[#1c1712] hover:ring-black/25"
                    }`}
                  >
                    {on ? "✓ " : ""}
                    {s.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2.5 pl-2">
              <span className="mr-1 text-[13px] text-[#1c1712]/60">Try</span>
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setPrompt(example);
                    generate(example);
                  }}
                  className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#1c1712]/75 transition hover:border-black/25 hover:text-[#1c1712]"
                >
                  {example}
                </button>
              ))}
            </div>

            {error && (
              <p role="alert" className="mt-5 max-w-3xl rounded-xl bg-red-50 px-4 py-3 text-[14px] font-semibold text-red-700">
                {error}
              </p>
            )}
          </div>
        </section>

        {palettes.length > 0 && (
          <section aria-label="Generated palettes">
            <div className="w-full px-6 pb-16 pt-8 sm:px-8 lg:px-12">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em]">Palettes for “{subject}”</h2>
                  <p className="mt-1 text-[13px] text-[#1c1712]/60" aria-live="polite">
                    Built from the industry, mood and color words in your description. Text colors are checked for WCAG contrast.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => generate(subject, variation + 1)}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#1c1712]/75 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
                >
                  ↻ Generate again
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {palettes.map((palette) => (
                  <PaletteCard key={palette.style} palette={palette} copied={copied} onCopy={copy} />
                ))}
              </div>
            </div>
          </section>
        )}

        <ToolPageSections config={toolPageContent["text-to-color-palette"]} variant="new" />
      </main>
    </div>
  );
}
