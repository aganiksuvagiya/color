import Link from "next/link";
import type { CSSProperties } from "react";

import { Header } from "@/components/header";
import { DataTableView } from "@/components/seo/data-table";
import { ColorBreadcrumb, ColorPanels, h2, lead, section, Sources, TextSamples, textLink, Updated, wrap } from "@/components/seo/color-page-parts";
import { Faq, RelatedLinks } from "@/components/seo/page-ui";
import { PaletteColorStrip } from "@/components/seo/palette-color-strip";
import { VariationSwitcher } from "@/components/seo/variation-switcher";
import { getContrastRatio } from "@/lib/accessibility";
import { formatCmyk, formatRgb, parseHex } from "@/lib/color-convert";
import { hexToHsl } from "@/lib/color-utils";
import type { ResolvedContentEntry } from "@/lib/seo/content";

/**
 * /colors/violet in its own layout. One name covers a pale pink-purple (CSS) and a deep blue-purple
 * (the color wheel), so the page shows the differences side by side instead of describing them.
 * The answer, FAQ, sources and <title> come from richColorPages.violet, like on the other color pages.
 */

const CSS_VIOLET = "#EE82EE";
const WHEEL_VIOLET = "#8000FF";
const DARK_VIOLET = "#9400D3";
const PURPLE = "#800080";
const DARK_INK = "#1C1712";
const WHITE = "#FFFFFF";

const violets = [
  { name: "CSS violet", hex: CSS_VIOLET, note: "What you get when you type violet in CSS or HTML. Light and pinkish." },
  { name: "Color wheel violet", hex: WHEEL_VIOLET, note: "The violet of rainbows and color wheels. Deep, and closer to blue." },
  { name: "CSS dark violet", hex: DARK_VIOLET, note: "Written darkviolet in CSS. Sits between the other two." },
];

const toc = [
  { title: "Violet vs purple", href: "#violet-vs-purple" },
  { title: "Which hex code", href: "#hex-codes" },
  { title: "Rainbow violet", href: "#rainbow" },
  { title: "Text on violet", href: "#text" },
  { title: "Palettes", href: "#palettes" },
  { title: "Shades", href: "#shades" },
  { title: "Meaning", href: "#meaning" },
  { title: "FAQ", href: "#faq" },
];

// Wavelength ranges from Wikipedia's "Visible spectrum" table.
const LIGHT_START = 380;
const LIGHT_END = 750;
const lightBands = [
  { name: "Violet", from: 380, to: 450 },
  { name: "Blue", from: 450, to: 485 },
  { name: "Cyan", from: 485, to: 500 },
  { name: "Green", from: 500, to: 565 },
  { name: "Yellow", from: 565, to: 590 },
  { name: "Orange", from: 590, to: 625 },
  { name: "Red", from: 625, to: 750 },
];
const lightAt = (nm: number) => ((nm - LIGHT_START) / (LIGHT_END - LIGHT_START)) * 100;
const lightGradient = `linear-gradient(90deg, #3B0078 0%, #7A00FF ${lightAt(420)}%, #1A2BFF ${lightAt(465)}%, #00D5F0 ${lightAt(492)}%, #14C81E ${lightAt(530)}%, #FFE900 ${lightAt(578)}%, #FF8A00 ${lightAt(607)}%, #F01400 ${lightAt(660)}%, #6E0000 100%)`;

// The part of the HSL hue circle between blue and pink.
const HUE_START = 230;
const HUE_END = 340;
const hueAt = (hue: number) => ((hue - HUE_START) / (HUE_END - HUE_START)) * 100;
const hueGradient = `linear-gradient(90deg, ${Array.from({ length: 12 }, (_, i) => `hsl(${HUE_START + i * 10} 100% 50%)`).join(", ")})`;
const huePins = [
  { hue: 270, dots: [WHEEL_VIOLET], label: "Color wheel violet", stem: "h-6", labelLeft: true },
  { hue: 282, dots: [DARK_VIOLET], label: "Dark violet", stem: "h-[5.25rem]" },
  { hue: 300, dots: [CSS_VIOLET, "#FF00FF", PURPLE], label: "CSS violet, magenta, purple", stem: "h-6" },
];

const versus: { label: string; violet: string; purple: string }[] = [
  { label: "In the rainbow", violet: "Yes, one wavelength at the end after blue", purple: "No, it's a mix of red, blue and violet light" },
  { label: "Hue on screen", violet: "270°, closer to blue", purple: "300°, red and blue in equal parts" },
  { label: "In CSS", violet: "violet gives the paler #EE82EE", purple: "purple gives #800080" },
  { label: "White text on it", violet: `${getContrastRatio(WHITE, WHEEL_VIOLET)}:1`, purple: `${getContrastRatio(WHITE, PURPLE)}:1` },
];

// The codes other sites give for plain "violet", read on their pages on 2026-12-21.
const competingCodes = [
  { hex: "#7F00FF", from: "Figma, HTML Color Codes", look: "Deep, bluish violet" },
  { hex: "#8000FF", from: "Wikipedia, and this page", look: "Looks the same as #7F00FF" },
  { hex: "#8F00FF", from: "Canva, QuillBot", look: "Slightly redder; also called electric violet" },
  { hex: "#EE82EE", from: "CSS, so every browser", look: "A different color: pale and pinkish" },
];

type Relative = { name: string; hex: string; note: string; versus?: string; href?: string };

const relatives: Relative[] = [
  { name: "Violet", hex: WHEEL_VIOLET, note: "The deep, bluish violet that stands in for the rainbow's." },
  { name: "CSS violet", hex: CSS_VIOLET, note: "What browsers show for violet. Pale and pinkish." },
  { name: "Purple", versus: "purple", hex: PURPLE, href: "/colors/purple", note: "Redder than #8000FF and half as light. CSS violet is the same hue, much paler." },
  { name: "Indigo", versus: "indigo", hex: "#4B0082", href: "/colors/indigo", note: "Nearly the same hue as #8000FF at half the lightness. Indigo is the dark one." },
  { name: "Lavender", versus: "lavender", hex: "#E6E6FA", href: "/colors/lavender", note: "Much paler, and its hue is blue. Beside violet it looks almost white." },
  { name: "Lilac", versus: "lilac", hex: "#C8A2C8", note: "The same hue as CSS violet with most of the color taken out, so it looks dusty." },
  { name: "Orchid", versus: "orchid", hex: "#DA70D6", note: "The closest CSS name to CSS violet: 2° away and slightly darker." },
  { name: "Magenta", versus: "magenta", hex: "#FF00FF", href: "/colors/magenta", note: "The hue of CSS violet at full strength. CSS violet is its soft version." },
];

type Mood = { name: string; note: string; page: string; ink: string; button: string; buttonInk: string; blocks: string[]; colors: string[] };

const palettes: Mood[] = [
  {
    name: "Violet and soft yellow",
    note: "Yellow is violet's opposite on the painter's color wheel, so this is the loudest pair. Keep the yellow pale and use violet for the small jobs.",
    page: "#FFF6C9", ink: "#1B1030", button: WHEEL_VIOLET, buttonInk: WHITE,
    blocks: ["#FFD84D", "#D9C2FF"],
    colors: ["#8000FF", "#D9C2FF", "#FFF6C9", "#FFD84D", "#1B1030"],
  },
  {
    name: "Violet, sage and cream",
    note: "Sage and cream slow violet down. A calm set for beauty, stationery or a small studio.",
    page: "#FBF6EA", ink: "#2B2036", button: DARK_VIOLET, buttonInk: WHITE,
    blocks: ["#A9B89A", "#DCE3D2"],
    colors: ["#9400D3", "#A9B89A", "#DCE3D2", "#FBF6EA", "#2B2036"],
  },
  {
    name: "Violet and deep green",
    note: "Like the flower on its stem. The green is dark enough to set the text in, which leaves violet free for buttons.",
    page: "#F1F5EC", ink: "#14532D", button: WHEEL_VIOLET, buttonInk: WHITE,
    blocks: ["#14532D", "#B79CED"],
    colors: ["#8000FF", "#B79CED", "#F1F5EC", "#14532D"],
  },
  {
    name: "Violet at night",
    note: "On a dark page, use the pale CSS violet for buttons. It stands out from the background and carries a dark label.",
    page: "#1A1026", ink: "#F3E8FF", button: CSS_VIOLET, buttonInk: "#1A1026",
    blocks: ["#8000FF", "#FFE27A"],
    colors: ["#1A1026", "#8000FF", "#EE82EE", "#F3E8FF", "#FFE27A"],
  },
];

const related = [
  { title: "Purple color codes", href: "/colors/purple" },
  { title: "Shades of purple", href: "/shades-of-purple" },
  { title: "Purple color palettes", href: "/color-palettes/purple" },
  { title: "Violet color meaning", href: "/color-meanings/violet" },
  { title: "Purple and gold", href: "/color-combinations/purple-and-gold" },
  { title: "Blue and purple", href: "/color-combinations/blue-and-purple" },
  { title: "Color wheel chart", href: "/color-wheel" },
  { title: "Convert a violet to any format", href: "/color-converter" },
];

function PaletteCard({ palette }: { palette: Mood }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl ring-1 ring-black/[0.08]">
      <div className="flex min-h-[17rem] flex-1" style={{ backgroundColor: palette.page, color: palette.ink }}>
        <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-6 p-6 sm:p-7">
          <div>
            <h3 className="text-[1.6rem] font-bold leading-[1.1] tracking-[-0.025em]">{palette.name}</h3>
            <p className="mt-3 max-w-[34ch] text-[15px] leading-6">{palette.note}</p>
          </div>
          <span className="rounded-full px-4 py-2 text-[14px] font-semibold" style={{ backgroundColor: palette.button, color: palette.buttonInk }}>
            Button text {getContrastRatio(palette.button, palette.buttonInk)}:1
          </span>
        </div>
        <div className="flex w-16 shrink-0 flex-col sm:w-28" aria-hidden="true">
          <span className="flex-[3]" style={{ backgroundColor: palette.blocks[0] }} />
          <span className="flex-[2]" style={{ backgroundColor: palette.blocks[1] }} />
          <span className="flex-1" style={{ backgroundColor: palette.button }} />
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <PaletteColorStrip colors={palette.colors} />
        <p className="mt-3 font-mono text-[13px] leading-6 text-[#1c1712]/70">{palette.colors.join("  ")}</p>
      </div>
    </article>
  );
}

export function VioletPage({ entry, updated }: { entry: ResolvedContentEntry; updated?: string }) {
  return (
    <main className="min-h-screen bg-white text-[#1c1712]" style={{ "--accent": DARK_VIOLET } as CSSProperties}>
      <Header />

      {/* ── The answer, then the three violets with their codes ── */}
      <section className={`${wrap} pb-14 pt-28 sm:pb-20`}>
        <ColorBreadcrumb name="Violet" />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h1 className="text-balance text-[2.5rem] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[3.4rem]">Violet color code: #EE82EE or #8000FF?</h1>
          <div>
            <p className="hub-answer text-[17px] leading-8 text-[#1c1712]/85">{entry.answer}</p>
            {updated && <Updated iso={updated} />}
          </div>
        </div>

        <h2 className="sr-only">Violet hex codes</h2>
        <div className="mt-10"><ColorPanels colors={violets} /></div>

        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-6 gap-y-1">
          {toc.map((item) => (
            <a key={item.href} href={item.href} className="py-2 text-[15px] font-semibold text-[#1c1712]/70 underline decoration-black/15 underline-offset-[6px] transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]">
              {item.title}
            </a>
          ))}
        </nav>
      </section>

      <div className={wrap}>
        {/* ── Violet vs purple ── */}
        <section id="violet-vs-purple" className={section}>
          <h2 className={h2}>Violet vs purple, side by side</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>
            Violet is in the rainbow and purple isn&apos;t. In everyday speech people use both words for anything between blue and red, but violet usually means the cooler, bluer end and purple the warmer one.
          </p>

          <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-3xl text-white">
            {[{ name: "Violet", hex: WHEEL_VIOLET }, { name: "Purple", hex: PURPLE }].map((c) => (
              <div key={c.hex} className="flex h-44 flex-col justify-end p-5 sm:h-64 sm:p-8" style={{ backgroundColor: c.hex }}>
                <p className="text-[1.6rem] font-bold leading-none tracking-[-0.03em] sm:text-[2.6rem]">{c.name}</p>
                <p className="mt-2 font-mono text-[14px]">{c.hex}</p>
              </div>
            ))}
          </div>
          <table className="mt-6 w-full table-fixed text-left text-[15px] leading-6">
            <caption className="sr-only">Violet and purple compared; violet is the first column, purple the second</caption>
            {versus.map((row) => (
              <tbody key={row.label} className="border-b border-black/[0.08]">
                <tr>
                  <th scope="rowgroup" colSpan={2} className="pt-4 text-[13px] font-normal text-[#1c1712]/65">{row.label}</th>
                </tr>
                <tr className="align-top font-semibold">
                  <td className="pb-4 pr-4 sm:pr-8">{row.violet}</td>
                  <td className="pb-4 pl-1 sm:pl-8">{row.purple}</td>
                </tr>
              </tbody>
            ))}
          </table>
          <p className={`${lead} mt-6`}>
            More on the warmer one: <Link prefetch={false} href="/colors/purple" className={textLink}>purple color codes and palettes</Link>.
          </p>

          <h3 className="mt-14 text-[1.4rem] font-bold tracking-[-0.02em]">Violet vs indigo, lavender, lilac, orchid and magenta</h3>
          <p className={`${lead} mt-3 max-w-[68ch]`}>In each strip, the color in the middle sits between the two violets: #8000FF on the left and #EE82EE on the right.</p>
          <table className="mt-6 w-full border-t border-black/[0.08] text-left text-[14px] leading-6 sm:text-[15px]">
            <caption className="sr-only">Violet compared with purple, indigo, lavender, lilac, orchid and magenta: hex code, hue, lightness and how each differs</caption>
            <thead className="hidden text-[13px] text-[#1c1712]/65 sm:table-header-group">
              <tr>
                <th scope="col" className="w-48 py-3 font-normal"><span className="sr-only">Side by side</span></th>
                <th scope="col" className="py-3 pr-6 font-normal">Color</th>
                <th scope="col" className="py-3 pr-6 font-normal">Hue</th>
                <th scope="col" className="py-3 pr-6 font-normal">Lightness</th>
                <th scope="col" className="py-3 font-normal">How it differs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.08]">
              {relatives.map((c) => {
                const { h, l } = hexToHsl(c.hex);
                return (
                  <tr key={c.name} className="align-top sm:align-middle">
                    <td className="w-20 py-4 pr-4 sm:w-48 sm:pr-8">
                      <div className="flex h-16 w-16 overflow-hidden rounded-xl sm:w-40" aria-hidden="true">
                        {c.versus && <span className="flex-1" style={{ backgroundColor: WHEEL_VIOLET }} />}
                        <span className="flex-[2]" style={{ backgroundColor: c.hex }} />
                        {c.versus && <span className="flex-1" style={{ backgroundColor: CSS_VIOLET }} />}
                      </div>
                    </td>
                    <th scope="row" className="py-4 pr-4 font-semibold sm:whitespace-nowrap sm:pr-6">
                      {c.versus ? <>Violet vs {c.href ? <Link prefetch={false} href={c.href} className={textLink}>{c.versus}</Link> : c.versus}</> : c.name}
                      <span className="block font-mono text-[13px] font-normal text-[#1c1712]/70">{c.hex}</span>
                      <span className="block text-[13px] font-normal tabular-nums text-[#1c1712]/70 sm:hidden">Hue {h}°<br />{l}% light</span>
                    </th>
                    <td className="hidden py-4 pr-6 tabular-nums sm:table-cell">{h}°</td>
                    <td className="hidden py-4 pr-6 tabular-nums sm:table-cell">{l}%</td>
                    <td className="py-4 text-[#1c1712]/75">{c.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* ── Which hex code ── */}
        <section id="hex-codes" className={section}>
          <h2 className={`${h2} text-balance`}>Why violet has more than one hex code</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={lead}>
              Look up violet on a few sites and you get a different hex code each time. The violet in a rainbow is a color of light that screens can&apos;t make, so every site picks its own stand-in. Most choose a deep violet. CSS went another way and gave the name to a pale pink-purple.
            </p>
            <p className={lead}>
              For a true violet, use #8000FF. #7F00FF differs by one step of red out of 255, too little to see, so there&apos;s no need to change one for the other. Use #EE82EE when you want the pale color, or when it has to match the word violet in CSS.
            </p>
          </div>
          <div className="mt-10 flex h-28 overflow-hidden rounded-2xl sm:h-36" aria-hidden="true">
            {competingCodes.map((c) => (
              <span key={c.hex} className="flex flex-1 items-end p-3 font-mono text-[11px] sm:p-5 sm:text-[14px]" style={{ backgroundColor: c.hex, color: c.hex === CSS_VIOLET ? DARK_INK : WHITE }}>{c.hex}</span>
            ))}
          </div>
          <div className="mt-4">
            <DataTableView
              table={{
                title: "Hex codes given for violet",
                columns: ["Hex code", "Who calls it violet", "How it looks", "RGB", "CMYK"],
                rows: competingCodes.map((c) => ({ hex: c.hex, cells: [c.hex, c.from, c.look, formatRgb(parseHex(c.hex)!), formatCmyk(parseHex(c.hex)!)] })),
              }}
            />
          </div>
          <p className="mt-3 text-[14px] leading-6 text-[#1c1712]/70">Codes as those sites showed them in December 2026.</p>
        </section>

        {/* ── Rainbow violet vs CSS violet ── */}
        <section id="rainbow" className={section}>
          <h2 className={`${h2} max-w-[22ch]`}>Why CSS violet doesn&apos;t match the rainbow</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <p className={lead}>
              Violet is the last color at the short end of the rainbow, light of about 380 to 450 nanometers. Screens can&apos;t make that light. They mix blue with some red instead. #8000FF sits halfway between blue and magenta on the screen color wheel, which is why it gets used as violet.
            </p>
            <p className={lead}>
              CSS took its violet from the older X11 list of color names, where it was already a light pink-purple. Its hue is 300°, the same as CSS purple and magenta. So #EE82EE is really a pale purple. For the rainbow&apos;s violet, write #8000FF; the closest CSS name is blueviolet (#8A2BE2), then darkviolet.
            </p>
          </div>

          <figure className="mt-12">
            <figcaption className="text-[15px] font-semibold">Light, by wavelength in nanometers</figcaption>
            <div className="mt-4 h-24 rounded-xl sm:h-28" style={{ background: lightGradient }} aria-hidden="true" />
            <div className="relative mt-2 h-14 text-[13px] leading-5" aria-hidden="true">
              {lightBands.map((band) => (
                <span
                  key={band.name}
                  className={`absolute top-0 border-l border-black/25 pl-2 ${band.name === "Violet" ? "font-semibold" : "text-[#1c1712]/70"} ${["Cyan", "Yellow", "Orange"].includes(band.name) ? "hidden lg:block" : ""}`}
                  style={{ left: `${lightAt(band.from)}%` }}
                >
                  {band.name}
                  <br />
                  <span className="tabular-nums">{band.from}</span>
                </span>
              ))}
            </div>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/70">
              Drawn with screen colors, so the violet end is an approximation, and the borders between colors aren&apos;t sharp. Purple has no place on this line.
            </p>
          </figure>

          <figure className="mt-12">
            <figcaption className="text-[15px] font-semibold">Screen colors, by hue angle</figcaption>
            <div className="mt-4 h-24 rounded-xl sm:h-28" style={{ background: hueGradient }} aria-hidden="true" />
            <div className="relative h-36" aria-hidden="true">
              {huePins.map((pin) => (
                <div
                  key={pin.hue}
                  className={`absolute top-0 flex flex-col ${pin.labelLeft ? "items-end text-right" : "items-start"}`}
                  style={pin.labelLeft ? { right: `${100 - hueAt(pin.hue)}%` } : { left: `${hueAt(pin.hue)}%` }}
                >
                  <span className={`w-px bg-[#1c1712]/50 ${pin.stem}`} />
                  <span className={`flex gap-1 ${pin.labelLeft ? "-mr-2.5" : "-ml-2.5"}`}>
                    {pin.dots.map((hex) => <span key={hex} className="h-5 w-5 rounded-full ring-2 ring-white" style={{ backgroundColor: hex }} />)}
                  </span>
                  <span className={`mt-1.5 block w-[6.5rem] text-[13px] leading-[1.15rem] sm:w-auto sm:whitespace-nowrap ${pin.labelLeft ? "-mr-2.5" : "-ml-2.5"}`}>
                    <span className="font-semibold tabular-nums">{pin.hue}°</span> {pin.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/70">Color wheel violet sits at 270°, dark violet at 282° and CSS violet at 300°, together with magenta and purple.</p>
          </figure>
        </section>

        {/* ── Contrast ── */}
        <section id="text" className={section}>
          <h2 className={h2}>What text reads on violet</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>
            The pale violet needs dark text and the deep ones need white. Small text needs at least 4.5:1 under WCAG AA. To test your own shade, use the <Link prefetch={false} href="/tools/contrast" className={textLink}>contrast checker</Link>.
          </p>
          <TextSamples colors={violets} dark={{ label: "Dark text", hex: DARK_INK }} />
        </section>

        {/* ── Palettes ── */}
        <section id="palettes" className={section}>
          <h2 className={h2}>Colors that go with violet</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>
            Soft yellow, sage, cream, silver and deep green all work. Four palettes to start from, each shown the way you would use it. Click a swatch to copy its hex code.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {palettes.map((palette) => <PaletteCard key={palette.name} palette={palette} />)}
          </div>
          <p className={`${lead} mt-8 max-w-[68ch]`}>
            On a screen the exact opposite of #8000FF is a lime green, #80FF00, not yellow. The yellow pairing comes from the painter&apos;s wheel, and it&apos;s much easier on the eyes.
          </p>
        </section>

        {/* ── Shades ── */}
        <section id="shades" className={section}>
          <h2 className={h2}>Shades, tints and tones of violet</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>Pick a violet to start from. Each row moves 10% at a time toward black, white or gray, and every swatch copies its hex code.</p>
          <VariationSwitcher bases={violets.map((v) => ({ label: v.name, hex: v.hex }))} />
        </section>

        {/* ── Meaning ── */}
        <section id="meaning" className={section}>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={h2}>What violet means</h2>
            <div>
              <p className={lead}>
                Violet is linked with imagination, spirituality and dignity, and through the flower with modesty. English has used it as a color name since around 1370.
              </p>
              <p className="mt-4 text-[16px]">
                <Link prefetch={false} href="/color-meanings/violet" className={textLink}>Read the full violet color meaning</Link>
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className={section}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <h2 className={h2}>Violet color questions</h2>
            <Faq items={entry.faq} />
          </div>
        </section>

        <section className={section}>
          <h2 className="text-[1.4rem] font-bold tracking-[-0.02em]">More on violet and purple</h2>
          <div className="mt-6"><RelatedLinks links={related} /></div>
          {entry.sources && <div className="mt-10"><Sources sources={entry.sources} /></div>}
        </section>
      </div>
    </main>
  );
}
