"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import { Header } from "./header";
import { ToolPageSections } from "@/components/seo/tool-page-sections";
import { formatOklch, parseHex } from "@/lib/color-convert";
import { hexToHsl } from "@/lib/color-utils";
import { toolPageContent } from "@/lib/seo/tool-pages";
import { tailwindPalettes, tailwindShadeKeys, type TailwindShade, type TailwindVersion } from "@/lib/tailwind-palette";

const shadeKeys = tailwindShadeKeys;

const GROUPS: { id: string; label: string; names: string[] | null }[] = [
  { id: "all", label: "All", names: null },
  { id: "gray", label: "Grays", names: ["slate", "gray", "zinc", "neutral", "stone", "mauve", "olive", "mist", "taupe"] },
  { id: "warm", label: "Warm", names: ["red", "orange", "amber", "yellow"] },
  { id: "green", label: "Greens", names: ["lime", "green", "emerald", "teal"] },
  { id: "blue", label: "Blues", names: ["cyan", "sky", "blue", "indigo"] },
  { id: "purple", label: "Purples", names: ["violet", "purple", "fuchsia", "pink", "rose"] },
];

type Format = "hex" | "oklch" | "rgb" | "hsl" | "class";
const FORMATS: { id: Format; label: string }[] = [
  { id: "hex", label: "HEX" },
  { id: "oklch", label: "OKLCH" },
  { id: "rgb", label: "RGB" },
  { id: "hsl", label: "HSL" },
  { id: "class", label: "Class" },
];

function isLight(hex: string): boolean {
  const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
  return (0.299*r + 0.587*g + 0.114*b)/255 > 0.55;
}

const VERSIONS: { id: TailwindVersion; label: string }[] = [
  { id: "v4", label: "v4" },
  { id: "v3", label: "v3" },
];

function formatValue({ hex, oklch }: TailwindShade, name: string, shade: string, f: Format) {
  if (f === "oklch") return oklch ?? formatOklch(parseHex(hex)!);
  if (f === "hex") return hex.toUpperCase();
  if (f === "class") return `${name}-${shade}`;
  if (f === "rgb") {
    return `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`;
  }
  const { h, s, l } = hexToHsl(hex);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

const { v4 } = tailwindPalettes;
const DOTS = [v4.indigo["600"], v4.sky["500"], v4.emerald["500"], v4.amber["500"], v4.rose["500"]].map((shade) => shade.hex);
const familyCount = Object.keys(v4).length;

export function TailwindColors() {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("all");
  const [format, setFormat] = useState<Format>("hex");
  const [version, setVersion] = useState<TailwindVersion>("v4");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = useCallback((text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1500);
  }, []);

  const active = GROUPS.find((g) => g.id === group) ?? GROUPS[0];
  const q = search.trim().toLowerCase();
  const families = Object.entries(tailwindPalettes[version]).filter(
    ([name]) => (!active.names || active.names.includes(name)) && name.toLowerCase().includes(q)
  );

  const copiedLabel = copiedKey?.startsWith("css:") ? "✓ CSS copied" : "✓ Copied";

  return (
    <div className="min-h-screen bg-white text-[#1c1712]">
      <Header />

      {copiedKey && (
        <div role="status" className="fixed bottom-8 left-1/2 z-[100] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1c1712] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg">
          {copiedLabel}
        </div>
      )}

      <main>
        {/* ── Header ── */}
        <section className="w-full px-6 pb-8 pt-28 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#1c1712]/60">
            <Link prefetch={false} href="/" className="transition hover:text-[#1c1712]/70">Home</Link>
            <span className="text-[#1c1712]/20">/</span>
            <Link prefetch={false} href="/tools" className="transition hover:text-[#1c1712]/70">Tools</Link>
            <span className="text-[#1c1712]/20">/</span>
            <span className="text-[#1c1712]/60">Tailwind Colors</span>
          </nav>
          <h1 className="mt-8 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">Tailwind CSS Colors</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="flex -space-x-1.5" aria-hidden="true">
              {DOTS.map((c, i) => (
                <span key={i} className="h-5 w-5 rounded-full ring-2 ring-white" style={{ backgroundColor: c }} />
              ))}
            </span>
            <p className="text-[16px] text-[#1c1712]/60">
              <span className="font-semibold text-[#1c1712]/80">{familyCount} families, {familyCount * shadeKeys.length} shades.</span> The default Tailwind CSS v4 palette, with the v3 codes one click away. Click any shade to copy it as HEX, OKLCH, RGB, HSL or a class name.
            </p>
          </div>
        </section>

        {/* ── Toolbar + families ── */}
        <section className="border-t border-black/[0.06]">
          <div className="z-20 border-b border-black/[0.06] bg-white/95 backdrop-blur lg:sticky lg:top-[86px]">
            <div className="flex w-full flex-wrap items-center gap-3 px-6 py-4 sm:px-8 lg:px-12">
              <label className="relative block w-full sm:w-64">
                <span className="sr-only">Search Tailwind colors</span>
                <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1c1712]/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search colors"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 w-full rounded-full bg-white pl-10 pr-4 text-[14px] text-[#1c1712] outline-none ring-1 ring-black/[0.12] transition placeholder:text-[#1c1712]/60 focus:ring-2 focus:ring-[#1c1712]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Color group">
                {GROUPS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGroup(g.id)}
                    aria-pressed={group === g.id}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                      group === g.id ? "bg-[#1c1712] text-white" : "text-[#1c1712]/65 ring-1 ring-black/[0.12] hover:text-[#1c1712] hover:ring-black/25"
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 lg:ml-auto" role="group" aria-label="Tailwind version">
                <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1c1712]/60">Version</span>
                <div className="flex rounded-full p-0.5 ring-1 ring-black/[0.12]">
                  {VERSIONS.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setVersion(v.id)}
                      aria-pressed={version === v.id}
                      className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                        version === v.id ? "bg-[#1c1712] text-white" : "text-[#1c1712]/65 hover:text-[#1c1712]"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Copy format">
                <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1c1712]/60">Copy as</span>
                <div className="flex rounded-full p-0.5 ring-1 ring-black/[0.12]">
                  {FORMATS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFormat(f.id)}
                      aria-pressed={format === f.id}
                      className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                        format === f.id ? "bg-[#1c1712] text-white" : "text-[#1c1712]/65 hover:text-[#1c1712]"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full px-6 py-8 sm:px-8 lg:px-12">
            <p className="mb-5 text-[14px] font-semibold text-[#1c1712]/80">
              {families.length} {families.length === 1 ? "family" : "families"}
              <span className="font-normal text-[#1c1712]/60"> · {families.length * shadeKeys.length} shades · Tailwind CSS {version}</span>
            </p>

            {families.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {families.map(([name, shades]) => {
                  const css = `@theme {\n${shadeKeys.map((s) => `  --color-${name}-${s}: ${shades[s].oklch ?? shades[s].hex};`).join("\n")}\n}`;
                  return (
                    <article key={name} className="overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-black/10" style={{ backgroundColor: shades["500"].hex }} />
                          <h2 className="text-[15px] font-semibold capitalize">{name}</h2>
                          <span className="font-mono text-[12px] uppercase text-[#1c1712]/60">{shades["500"].hex}</span>
                        </div>
                        <button
                          onClick={() => handleCopy(css, `css:${name}`)}
                          className="shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold text-[#1c1712]/65 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
                        >
                          Copy CSS
                        </button>
                      </div>
                      <div className="flex h-24 overflow-hidden">
                        {shadeKeys.map((shade) => {
                          const { hex } = shades[shade];
                          const key = `${name}-${shade}`;
                          const light = isLight(hex);
                          const value = formatValue(shades[shade], name, shade, format);
                          return (
                            <div key={shade} className="group/swatch relative flex-1 transition-[flex] duration-300 hover:z-10 hover:flex-[3]" style={{ backgroundColor: hex }}>
                              <button
                                onClick={() => handleCopy(value, key)}
                                className="absolute inset-0 flex flex-col items-center justify-between px-1 py-2.5"
                                aria-label={`Copy ${name}-${shade}: ${value}`}
                              >
                                <span className="font-mono text-[10px] font-semibold" style={{ color: light ? "rgba(0,0,0,0.55)" : "rgba(255,255,255,0.8)" }}>
                                  {shade}
                                </span>
                                <span className="max-w-full truncate whitespace-nowrap rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover/swatch:opacity-100">
                                  {copiedKey === key ? "✓ Copied" : value}
                                </span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="text-[15px] text-[#1c1712]/60">
                No colors match &ldquo;{search}&rdquo;.{" "}
                <button onClick={() => { setSearch(""); setGroup("all"); setVersion("v4"); }} className="font-semibold text-[#c2410c] hover:underline">Clear filters</button>
              </p>
            )}
          </div>
        </section>

        <ToolPageSections config={toolPageContent.tailwind} variant="new" />
      </main>
    </div>
  );
}
