"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { Header } from "./header";
import { SwatchStrip, useCopy } from "@/components/seo/swatch-strip";
import { ToolPageSections } from "@/components/seo/tool-page-sections";
import { getContrastRatio, getWcagLevel } from "@/lib/accessibility";
import { findClosestColorName } from "@/lib/color-names";
import { toolPageContent } from "@/lib/seo/tool-pages";
import { extractSiteColors, SiteColorError, type ExtractStage } from "@/lib/site-colors/extract";
import { summarizeSiteColors } from "@/lib/site-colors/summarize";
import type { BrandColor, ColorRole, SiteColorReport } from "@/lib/site-colors/types";
import { normalizeSiteUrl } from "@/lib/site-colors/url";

const EXAMPLES = ["stripe.com", "github.com", "tailwindcss.com", "mailchimp.com", "wikipedia.org", "vercel.com"];

const STAGES: Record<ExtractStage, string> = {
  page: "Loading the page…",
  styles: "Reading its stylesheets…",
  render: "Rendering the page in a safe sandbox…",
  analyze: "Measuring every color…",
};

const ROLE_LABEL: Record<ColorRole, string> = {
  background: "Background",
  text: "Text",
  heading: "Headings",
  link: "Links",
  button: "Buttons",
  graphic: "Logo & icons",
  border: "Borders",
  stylesheet: "CSS",
};

const TOKEN_FOR_TEXT: Record<string, string> = {
  "Body text": "text",
  Headings: "heading",
  Links: "link",
  "Muted text": "text-muted",
  "Secondary text": "text-secondary",
  "Text on dark sections": "text-inverse",
};

function Icon({ children, size = 16 }: { children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const GlobeIcon = () => (
  <Icon size={18}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);
const CopyIcon = () => (
  <Icon size={14}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </Icon>
);
const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="10" opacity="0.25" />
    <path d="M12 2a10 10 0 0 1 10 10" />
  </svg>
);

function SectionTitle({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h2 className="text-[1.35rem] font-semibold tracking-[-0.02em]">{children}</h2>
      {note && <p className="text-[13px] text-[#1c1712]/60">{note}</p>}
    </div>
  );
}

function ContrastBadge({ ratio }: { ratio: number | null }) {
  if (ratio === null) return null;
  const level = getWcagLevel(ratio);
  const tone = level === "Fail" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700";
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${tone}`} title="WCAG contrast ratio against the background behind it">
      {ratio.toFixed(1)}:1 {level === "Fail" ? "low" : level}
    </span>
  );
}

function HexButton({ hex, copied, onCopy, className = "" }: { hex: string; copied: string | null; onCopy: (hex: string) => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => onCopy(hex)}
      className={`inline-flex items-center gap-1.5 font-mono text-[12.5px] text-[#1c1712]/65 transition hover:text-[#1c1712] ${className}`}
      aria-label={`Copy ${hex}`}
    >
      {copied === hex ? "✓ Copied" : hex}
      <span className="text-[#1c1712]/30">
        <CopyIcon />
      </span>
    </button>
  );
}

function BrandCard({ title, color, copied, onCopy, empty }: { title: string; color: BrandColor | null; copied: string | null; onCopy: (hex: string) => void; empty: string }) {
  if (!color) {
    return (
      <div className="flex min-h-[13rem] flex-col justify-between rounded-2xl p-5 ring-1 ring-dashed ring-black/[0.12]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1c1712]/60">{title}</p>
        <p className="text-[14px] leading-6 text-[#1c1712]/60">{empty}</p>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
      <button
        type="button"
        onClick={() => onCopy(color.hex)}
        className="relative block h-28 w-full text-left sm:h-32"
        style={{ backgroundColor: color.hex }}
        aria-label={`Copy ${title} color ${color.hex}`}
      >
        <span className="absolute left-4 top-4 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">{title}</span>
        {copied === color.hex && <span className="absolute bottom-3 right-4 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white">✓ Copied</span>}
      </button>
      <div className="p-4">
        <p className="text-[15px] font-semibold">
          {findClosestColorName(color.hex)}
          {color.neutral && <span className="ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold text-[#1c1712]/60 ring-1 ring-black/[0.1]">neutral</span>}
        </p>
        <HexButton hex={color.hex} copied={copied} onCopy={onCopy} className="mt-0.5" />
        {color.reasons.length > 0 && (
          <ul className="mt-3 space-y-1 text-[13px] leading-5 text-[#1c1712]/60">
            {color.reasons.map((reason) => (
              <li key={reason} className="flex gap-2">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#c2410c]" />
                {reason}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** For text whose real background is unknown (it sits on a photo): whichever of white or ink shows it. */
function sampleSurface(hex: string) {
  return getContrastRatio(hex, "#FFFFFF") >= getContrastRatio(hex, "#1C1712") ? "#FFFFFF" : "#1C1712";
}

function cssRadius(radius: string) {
  const px = parseFloat(radius);
  return radius.endsWith("px") && px > 40 ? "9999px" : radius;
}

function buildTokens(report: SiteColorReport) {
  const tokens: Array<[string, string]> = [];
  const push = (name: string, hex: string | undefined | null) => {
    if (hex && !tokens.some(([n]) => n === name)) tokens.push([name, hex]);
  };
  push("primary", report.primary?.hex);
  push("secondary", report.secondary?.hex);
  push("accent", report.accent?.hex);
  push("background", report.backgrounds[0]?.hex);
  push("surface", report.backgrounds[1]?.hex);
  for (const t of report.text) push(TOKEN_FOR_TEXT[t.label], t.label in TOKEN_FOR_TEXT ? t.hex : null);
  const button = report.buttons.find((b) => b.background) ?? report.buttons[0];
  if (button) {
    push("button", button.background ?? button.border);
    push("button-text", button.text);
  }
  return tokens;
}

type ExportFormat = "css" | "tailwind" | "json";

function buildExport(report: SiteColorReport, format: ExportFormat) {
  const host = new URL(report.url).hostname;
  const tokens = buildTokens(report);
  const palette = report.palette.map((c) => c.hex);
  if (format === "json") {
    return JSON.stringify(
      {
        source: report.url,
        primary: report.primary?.hex ?? null,
        secondary: report.secondary?.hex ?? null,
        accent: report.accent?.hex ?? null,
        palette,
        text: Object.fromEntries(report.text.map((t) => [t.label, t.hex])),
        backgrounds: Object.fromEntries(report.backgrounds.map((b) => [b.label, b.hex])),
        buttons: report.buttons.map((b) => ({ background: b.background, text: b.text, border: b.border })),
      },
      null,
      2,
    );
  }
  const lines = [...tokens.map(([name, hex]) => `  --color-${name}: ${hex};`), ...palette.map((hex, i) => `  --color-palette-${i + 1}: ${hex};`)];
  if (format === "tailwind") return `/* Tailwind CSS v4: colors from ${host}, found with HueFlow */\n@theme {\n${lines.join("\n")}\n}`;
  return `/* Colors from ${host}, found with HueFlow */\n:root {\n${lines.join("\n")}\n}`;
}

function Results({ report, copied, onCopy }: { report: SiteColorReport; copied: string | null; onCopy: (value: string) => void }) {
  const [format, setFormat] = useState<ExportFormat>("css");
  const host = new URL(report.url).hostname.replace(/^www\./, "");
  const hexes = report.palette.map((c) => c.hex);
  const allHex = hexes.join(", ");
  const generatorColors = [...new Set([report.primary?.hex, report.secondary?.hex, report.accent?.hex, ...hexes].filter(Boolean) as string[])].slice(0, 5);
  const generatorHref = `/generator?label=${encodeURIComponent(`${host} colors`)}&c=${generatorColors.map((h) => h.slice(1)).join("-")}`;
  const exportText = buildExport(report, format);
  const buttonTotal = report.buttons.reduce((s, b) => s + b.count, 0);

  return (
    <div className="space-y-14">
      {/* Summary */}
      <section aria-label="Complete palette">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#c2410c]">Complete palette</p>
            <h2 className="mt-1 truncate text-[1.6rem] font-semibold tracking-[-0.03em]">{report.title || host}</h2>
            <a href={report.url} target="_blank" rel="nofollow noopener noreferrer" className="text-[13px] text-[#1c1712]/60 underline-offset-2 hover:underline">
              {report.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onCopy(allHex)}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#1c1712]/70 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
            >
              <CopyIcon />
              {copied === allHex ? "✓ Copied" : "Copy all HEX"}
            </button>
            <Link prefetch={false} href={generatorHref} className="rounded-full bg-[#1c1712] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#c2410c]">
              Open in generator →
            </Link>
          </div>
        </div>
        <SwatchStrip colors={hexes} height="h-28" copied={copied} onCopy={onCopy} />
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {report.palette.map((c) => (
            <li key={c.hex} className="overflow-hidden rounded-xl ring-1 ring-black/[0.07]">
              <button type="button" onClick={() => onCopy(c.hex)} className="block h-14 w-full" style={{ backgroundColor: c.hex }} aria-label={`Copy ${c.hex}`} />
              <div className="px-3 py-2.5">
                <p className="truncate text-[13px] font-semibold">{findClosestColorName(c.hex)}</p>
                <HexButton hex={c.hex} copied={copied} onCopy={onCopy} />
                <p className="mt-1 truncate text-[11.5px] text-[#1c1712]/60">{c.roles.slice(0, 3).map((r) => ROLE_LABEL[r]).join(" · ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Primary / secondary */}
      <section aria-label="Primary and secondary colors">
        <SectionTitle note="Picked from buttons, links, logo, large colored areas and CSS names like --primary.">Primary &amp; secondary colors</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-3">
          <BrandCard title="Primary" color={report.primary} copied={copied} onCopy={onCopy} empty="No clear brand color found on this page." />
          <BrandCard title="Secondary" color={report.secondary} copied={copied} onCopy={onCopy} empty="The site leans on a single brand color." />
          <BrandCard title="Accent" color={report.accent} copied={copied} onCopy={onCopy} empty="No third brand color: the site keeps its palette tight." />
        </div>
      </section>

      <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Text */}
        <section aria-label="Text colors">
          <SectionTitle note="Share of visible text, by size · contrast against the background behind it">Text colors</SectionTitle>
          {report.text.length ? (
            <ul className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
              {report.text.map((t) => (
                <li key={`${t.label}-${t.hex}`} className="flex items-center gap-3 px-4 py-3">
                  <span
                    className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg text-[18px] font-semibold ring-1 ring-black/10"
                    style={{ backgroundColor: t.background ?? sampleSurface(t.hex), color: t.hex }}
                    aria-hidden="true"
                  >
                    Aa
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold">{t.label}</span>
                    <span className="flex flex-wrap items-center gap-x-2">
                      <HexButton hex={t.hex} copied={copied} onCopy={onCopy} />
                      {t.share > 0 && <span className="text-[12px] text-[#1c1712]/60">{Math.max(1, Math.round(t.share * 100))}% of text</span>}
                    </span>
                  </span>
                  <ContrastBadge ratio={t.contrast} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl p-5 text-[14px] text-[#1c1712]/60 ring-1 ring-black/[0.07]">No visible text colors were found.</p>
          )}
        </section>

        {/* Backgrounds */}
        <section aria-label="Background colors">
          <SectionTitle note="Share of the page each background covers">Background colors</SectionTitle>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {report.backgrounds.map((b) => (
              <li key={b.hex} className="overflow-hidden rounded-xl ring-1 ring-black/[0.07]">
                <button type="button" onClick={() => onCopy(b.hex)} className="block h-20 w-full border-b border-black/[0.06]" style={{ backgroundColor: b.hex }} aria-label={`Copy ${b.hex}`} />
                <div className="px-3 py-2.5">
                  <p className="truncate text-[13px] font-semibold">{b.label}</p>
                  <HexButton hex={b.hex} copied={copied} onCopy={onCopy} />
                  {b.share > 0 && (
                    <span className="mt-2 flex items-center gap-2">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/[0.07]">
                        <span className="block h-full rounded-full bg-[#c2410c]" style={{ width: `${Math.max(3, Math.round(b.share * 100))}%` }} />
                      </span>
                      <span className="w-9 text-right font-mono text-[11px] text-[#1c1712]/60">{Math.max(1, Math.round(b.share * 100))}%</span>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Buttons */}
      <section aria-label="Button colors">
        <SectionTitle note={buttonTotal ? `${buttonTotal} button${buttonTotal === 1 ? "" : "s"} measured on the page` : "Taken from the button styles in the site's CSS"}>Button colors</SectionTitle>
        {report.buttons.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {report.buttons.map((b, i) => (
              <li key={`${b.background}-${b.text}-${b.border}-${i}`} className="overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
                <div className="flex h-28 items-center justify-center border-b border-black/[0.06] px-4" style={{ backgroundColor: b.surface }}>
                  <span
                    className="max-w-full truncate px-5 py-2.5 text-[14px]"
                    style={{
                      backgroundColor: b.background ?? "transparent",
                      color: b.text,
                      border: b.border ? `1.5px solid ${b.border}` : undefined,
                      borderRadius: cssRadius(b.radius),
                      fontWeight: Number(b.fontWeight) || 600,
                    }}
                  >
                    {b.label || "Button"}
                  </span>
                </div>
                <dl className="space-y-1.5 px-4 py-3 text-[12.5px]">
                  {b.background && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#1c1712]/60">Background</dt>
                      <dd><HexButton hex={b.background} copied={copied} onCopy={onCopy} /></dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#1c1712]/60">Text</dt>
                    <dd><HexButton hex={b.text} copied={copied} onCopy={onCopy} /></dd>
                  </div>
                  {b.border && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#1c1712]/60">Border</dt>
                      <dd><HexButton hex={b.border} copied={copied} onCopy={onCopy} /></dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <dt className="text-[#1c1712]/60">{b.fromCss ? "From the CSS" : `${b.count} on page`}</dt>
                    <dd><ContrastBadge ratio={b.contrast} /></dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl p-5 text-[14px] text-[#1c1712]/60 ring-1 ring-black/[0.07]">No styled buttons were found on this page.</p>
        )}
      </section>

      {/* Export */}
      <section aria-label="Export">
        <SectionTitle note="Named tokens plus the full palette">Export the colors</SectionTitle>
        <div className="overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-3 py-2">
            <div className="flex gap-1" role="tablist" aria-label="Export format">
              {(["css", "tailwind", "json"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={format === f}
                  onClick={() => setFormat(f)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${format === f ? "bg-[#1c1712] text-white" : "text-[#1c1712]/60 hover:text-[#1c1712]"}`}
                >
                  {f === "css" ? "CSS variables" : f === "tailwind" ? "Tailwind" : "JSON"}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onCopy(exportText)}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#1c1712]/70 ring-1 ring-black/[0.12] transition hover:text-[#1c1712]"
            >
              <CopyIcon />
              {copied === exportText ? "✓ Copied" : "Copy code"}
            </button>
          </div>
          <pre className="max-h-80 overflow-auto bg-[#faf9f7] p-4 font-mono text-[12.5px] leading-6 text-[#1c1712]/80">{exportText}</pre>
        </div>
      </section>

      <section aria-label="About these results" className="rounded-2xl bg-[#faf9f7] p-5 text-[13.5px] leading-6 text-[#1c1712]/65">
        <p>
          We read the page&apos;s HTML and stylesheets and render it in a locked sandbox, without running its scripts, so colors inside photos, videos and canvas
          aren&apos;t counted, and parts that only appear after JavaScript runs may be missing. Results reflect the light version of the page at desktop width.
        </p>
        {report.notes.map((note) => (
          <p key={note} className="mt-2 font-semibold text-[#1c1712]/75">
            {note}
          </p>
        ))}
      </section>
    </div>
  );
}

export function WebsiteColorExtractor() {
  const [url, setUrl] = useState("");
  const [stage, setStage] = useState<ExtractStage | null>(null);
  const [error, setError] = useState("");
  const [report, setReport] = useState<SiteColorReport | null>(null);
  const { copied, copy } = useCopy();
  const inputRef = useRef<HTMLInputElement>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const loading = stage !== null;

  async function analyze(input: string) {
    const target = normalizeSiteUrl(input);
    if (!target) {
      setError("Enter a public website address, like stripe.com.");
      return;
    }
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setError("");
    setReport(null);
    setStage("page");
    try {
      const raw = await extractSiteColors(target, { signal: controller.signal, onStage: setStage });
      const result = summarizeSiteColors(raw);
      if (result.palette.length < 2 && !result.text.length && !result.buttons.length) {
        throw new SiteColorError(
          "That page shows almost nothing until its JavaScript runs (it may redirect by script or build itself in the browser), so its colors can't be read. Try another page of the site, like /about or /pricing.",
        );
      }
      setReport(result);
      const share = new URL(window.location.href);
      share.searchParams.set("url", target.href.replace(/^https:\/\//, "").replace(/\/$/, ""));
      window.history.replaceState(null, "", share);
    } catch (e) {
      if (controller.signal.aborted) return;
      setError(e instanceof SiteColorError ? e.message : "Something went wrong while reading that page. Try another address.");
    } finally {
      if (controllerRef.current === controller) setStage(null);
    }
  }

  // A shared link (?url=stripe.com) runs straight away.
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("url");
    if (initial) {
      setUrl(initial);
      void analyze(initial);
    }
    return () => controllerRef.current?.abort();
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim()) {
      inputRef.current?.focus();
      return;
    }
    void analyze(url);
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
            <span className="text-[#1c1712]/60">Website Color Extractor</span>
          </nav>
          <h1 className="mt-8 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">Website Color Extractor</h1>
          <p className="hub-description mt-5 max-w-3xl text-[16px] leading-7 text-[#1c1712]/60">
            <span className="font-semibold text-[#1c1712]/80">Paste any website URL to extract its colors.</span> Get its complete color palette, the primary and
            secondary brand colors, and the exact text, button and background colors, with HEX codes ready to copy. No browser extension to install, free, no signup.
          </p>
        </section>

        <section className="border-t border-black/[0.06]">
          <div className={`w-full px-6 pt-8 sm:px-8 lg:px-12 ${loading || report ? "pb-2" : "pb-12"}`}>
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 rounded-full border border-black/[0.12] bg-white p-2 pl-6 text-[#1c1712]/60 shadow-[0_2px_16px_rgba(28,23,18,0.06)] transition focus-within:border-[#1c1712] focus-within:shadow-[0_4px_24px_rgba(28,23,18,0.12)]"
            >
              <GlobeIcon />
              <input
                ref={inputRef}
                type="text"
                inputMode="url"
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="e.g. stripe.com"
                aria-label="Website URL"
                className="h-12 min-w-0 flex-1 bg-transparent px-1 text-[17px] text-[#1c1712] outline-none placeholder:text-[#1c1712]/60"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#1c1712] px-6 text-[15px] font-semibold text-white transition hover:bg-[#c2410c] disabled:cursor-wait disabled:opacity-70 sm:px-8"
              >
                {loading ? (
                  <>
                    <Spinner />
                    <span className="hidden sm:inline">Extracting</span>
                  </>
                ) : (
                  "Extract colors"
                )}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2.5 pl-2">
              <span className="mr-1 text-[13px] text-[#1c1712]/60">Try</span>
              {EXAMPLES.map((host) => (
                <button
                  key={host}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setUrl(host);
                    void analyze(host);
                  }}
                  className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#1c1712]/75 transition hover:border-black/25 hover:text-[#1c1712] disabled:opacity-60"
                >
                  {host}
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

        {(loading || report) && (
          <section>
            <div className="w-full px-6 pb-16 pt-8 sm:px-8 lg:px-12">
              {loading && (
                <div aria-live="polite">
                  <p className="mb-4 flex items-center gap-2 text-[14px] font-semibold text-[#1c1712]/70">
                    <Spinner />
                    {stage ? STAGES[stage] : ""}
                  </p>
                  <div className="h-28 animate-pulse rounded-2xl bg-black/[0.05]" />
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {Array.from({ length: 6 }, (_, i) => (
                      <div key={i} className="h-28 animate-pulse rounded-xl bg-black/[0.04]" />
                    ))}
                  </div>
                </div>
              )}
              {!loading && report && <Results report={report} copied={copied} onCopy={copy} />}
            </div>
          </section>
        )}

        <ToolPageSections config={toolPageContent["website-color-extractor"]} variant="new" />
      </main>
    </div>
  );
}
