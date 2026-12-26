"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useMemo, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Header } from "./header";
import { PaintOnHoverText, type PaintPart } from "./paint-on-hover-text";
import { DailyChallengeBanner } from "./daily-challenge-banner";
import { StructuredData } from "./seo/structured-data";
import { generateRandomPalette, hexToHsl, hslToHex, getContrastText } from "@/lib/color-utils";
import { generateHarmony } from "@/lib/harmony";
import { generateShades } from "@/lib/shades";
import { generateTrendingPalettes, dayIndex } from "@/lib/trending";
import { getContrastRatio, getWcagLevel } from "@/lib/accessibility";
import { encodePalette } from "@/lib/share-utils";
import { buildFaqSchema } from "@/lib/seo/schema";
import type { Palette } from "@/lib/types";

// Deterministic starting palette so the hero renders identically on server and
// client; randomized regeneration only ever runs from a user interaction.
const DEFAULT_HERO_PALETTE: Palette = {
  label: "Terracotta Sessions",
  colors: [
    { name: "Carbon", hex: "#241008", role: "neutral", text: "light" },
    { name: "Brick Lane", hex: "#C94B1A", role: "primary", text: "light" },
    { name: "Fern Valley", hex: "#7FBE6B", role: "success", text: "dark" },
    { name: "Honey Light", hex: "#F4B93F", role: "warning", text: "dark" },
    { name: "Ember Glow", hex: "#F15B2A", role: "accent", text: "light" },
  ],
};

// Hand-curated so the discover grid always looks intentional rather than
// randomly rolled — this is the one place the brief explicitly asks for that.
const DISCOVER_COLLECTIONS: { label: string; href: string; colors: string[] }[] = [
  { label: "Minimal", href: "/generator?label=Minimal&c=F5F3EF-E4E0D8-C9C4B8-8A857A-1C1712", colors: ["#F5F3EF", "#E4E0D8", "#C9C4B8", "#8A857A", "#1C1712"] },
  { label: "Warm", href: "/generator?label=Warm&c=2B140A-C94B1A-F15B2A-F4B93F-FCE0B8", colors: ["#2B140A", "#C94B1A", "#F15B2A", "#F4B93F", "#FCE0B8"] },
  { label: "Cool", href: "/generator?label=Cool&c=0B1E33-1D4E89-3E82C4-8FC1E3-DFF0FA", colors: ["#0B1E33", "#1D4E89", "#3E82C4", "#8FC1E3", "#DFF0FA"] },
  { label: "Luxury", href: "/generator?label=Luxury&c=120E0A-4A3418-B9924A-E6D5AE-0D0D0D", colors: ["#120E0A", "#4A3418", "#B9924A", "#E6D5AE", "#0D0D0D"] },
  { label: "Nature", href: "/generator?label=Nature&c=1D2B1A-3F6B3A-7FA65C-C6D9A1-F2EFE1", colors: ["#1D2B1A", "#3F6B3A", "#7FA65C", "#C6D9A1", "#F2EFE1"] },
  { label: "Pastel", href: "/generator?label=Pastel&c=FBEAF0-F7D9E3-CDE7F0-D7F0DD-FFF3D6", colors: ["#FBEAF0", "#F7D9E3", "#CDE7F0", "#D7F0DD", "#FFF3D6"] },
  { label: "Bold", href: "/generator?label=Bold&c=0D0D0D-E8531F-FFD23F-2EC4B6-FF3366", colors: ["#0D0D0D", "#E8531F", "#FFD23F", "#2EC4B6", "#FF3366"] },
  { label: "Dark", href: "/generator?label=Dark&c=0A0A0A-1C1C1C-32302E-524F4A-8C8781", colors: ["#0A0A0A", "#1C1C1C", "#32302E", "#524F4A", "#8C8781"] },
  { label: "Modern", href: "/generator?label=Modern&c=13111A-5B3DF5-8F7BFF-C9C0FF-F3F1FF", colors: ["#13111A", "#5B3DF5", "#8F7BFF", "#C9C0FF", "#F3F1FF"] },
  { label: "Trending", href: "/trends", colors: [] },
];

// The highest-volume searches HueFlow now has pages for (see docs/GROWTH-PLAN.md).
const POPULAR_LINKS = [
  { href: "/shades-of-blue", label: "Shades of Blue", hex: "#1E90FF" },
  { href: "/shades-of-pink", label: "Shades of Pink", hex: "#FF69B4" },
  { href: "/shades-of-purple", label: "Shades of Purple", hex: "#9370DB" },
  { href: "/shades-of-green", label: "Shades of Green", hex: "#2E8B57" },
  { href: "/pastel-colors", label: "Pastel Colors", hex: "#FFD1DC" },
  { href: "/color-wheel", label: "Color Wheel", hex: "#FFE600" },
  { href: "/color-mixing-chart", label: "Color Mixing Chart", hex: "#FF8000" },
  { href: "/color-palettes/pastel", label: "Pastel Palettes", hex: "#F4C2C2" },
  { href: "/color-palettes", label: "Palette Library", hex: "#E8531F" },
  { href: "/color-codes", label: "Color Codes", hex: "#1C1712" },
];

const DEEPER_ITEMS = [
  {
    title: "Color Psychology",
    body: "Understand the feeling behind a color before it ships.",
    href: "/color-psychology",
  },
  {
    title: "Color Harmony",
    body: "Find complementary, analogous, and triadic relationships.",
    href: "/tools/color-harmony",
  },
  {
    title: "Accessibility",
    body: "Check contrast and readability against WCAG standards.",
    href: "/tools/contrast",
  },
  {
    title: "Shades & Variations",
    body: "Build a complete tint-and-shade system from one color.",
    href: "/tools/tailwind-scale",
  },
];

const FOR_YOU = [
  {
    title: "Designers",
    body: "Build visual systems, interfaces, and brand palettes faster, with harmony and contrast handled for you.",
    href: "/generator",
    cta: "Open the generator",
  },
  {
    title: "Developers",
    body: "Get production-ready HEX, RGB, HSL, and accessible color combinations, exportable straight into your stack.",
    href: "/tools/design-tokens",
    cta: "Generate design tokens",
  },
  {
    title: "Brands",
    body: "Explore palettes that communicate the right personality, or analyze the colors a brand already uses.",
    href: "/tools/website-color-extractor",
    cta: "Get a website's colors",
  },
];

const WHY_HUEFLOW = [
  { title: "Explore faster", body: "Find useful combinations without endless trial and error." },
  { title: "Create with confidence", body: "Use harmony and accessibility tools together, not separately." },
  { title: "Keep everything in one place", body: "Generate, explore, test, and copy colors from one workspace." },
  { title: "Made for real projects", body: "Colors come in formats designers and developers can actually use." },
];

const COLOR_MOODS: { label: string; emoji: string; description: string; colors: string[]; href: string }[] = [
  {
    label: "Calm",
    emoji: "🌊",
    description: "Still. Balanced. At ease.",
    colors: ["#D6E8F0", "#A8C8D8", "#6B9EB8", "#3A7A96", "#1E4D66"],
    href: "/generator?label=Calm&c=D6E8F0-A8C8D8-6B9EB8-3A7A96-1E4D66",
  },
  {
    label: "Energetic",
    emoji: "⚡",
    description: "Vivid. Forward. Electric.",
    colors: ["#0A0A0A", "#E8531F", "#FF6B35", "#FFD23F", "#FFF3D6"],
    href: "/generator?label=Energetic&c=0A0A0A-E8531F-FF6B35-FFD23F-FFF3D6",
  },
  {
    label: "Serene",
    emoji: "🌿",
    description: "Gentle. Natural. Grounded.",
    colors: ["#F2EFE1", "#C6D9A1", "#7FA65C", "#3F6B3A", "#1D2B1A"],
    href: "/generator?label=Serene&c=F2EFE1-C6D9A1-7FA65C-3F6B3A-1D2B1A",
  },
  {
    label: "Luxe",
    emoji: "✨",
    description: "Rich. Refined. Timeless.",
    colors: ["#0D0D0D", "#2A1F0E", "#B9924A", "#E6D5AE", "#F8F3E8"],
    href: "/generator?label=Luxe&c=0D0D0D-2A1F0E-B9924A-E6D5AE-F8F3E8",
  },
  {
    label: "Playful",
    emoji: "🎨",
    description: "Bright. Fun. Unexpected.",
    colors: ["#FF3366", "#FF6B35", "#FFD23F", "#2EC4B6", "#8B4A9C"],
    href: "/generator?label=Playful&c=FF3366-FF6B35-FFD23F-2EC4B6-8B4A9C",
  },
  {
    label: "Bold",
    emoji: "🔥",
    description: "Strong. Direct. Unforgettable.",
    colors: ["#0D0D0D", "#1D4E89", "#E8531F", "#FFD23F", "#F5F5F5"],
    href: "/generator?label=Bold&c=0D0D0D-1D4E89-E8531F-FFD23F-F5F5F5",
  },
];

// Direct links to the rewritten palette pages. The homepage is the page Google crawls most,
// and before this block it only linked their hubs, leaving them two or three clicks deep.
const GUIDE_LINKS: { href: string; title: string; meta: string; colors: string[] }[] = [
  { href: "/best-colors-for/healthcare-websites", title: "Healthcare website colors", meta: "8 palettes", colors: ["#1D4ED8", "#0D9488", "#BAE6FD", "#F8FAFC", "#F1F5F9"] },
  { href: "/best-colors-for/finance-websites", title: "Finance & banking palettes", meta: "6 palettes", colors: ["#0B2545", "#1E40AF", "#14532D", "#B08D57", "#FBF8F1"] },
  { href: "/best-colors-for/ecommerce-conversions", title: "Ecommerce store palettes", meta: "6 palettes", colors: ["#C2410C", "#1E293B", "#B91C1C", "#15803D", "#FFFFFF"] },
  { href: "/best-colors-for/fitness-websites", title: "Gym & fitness palettes", meta: "6 palettes", colors: ["#1A1A1A", "#F97316", "#DC2626", "#84A98C", "#F5F0E8"] },
  { href: "/best-colors-for/portfolio-websites", title: "Portfolio website palettes", meta: "6 palettes", colors: ["#111111", "#E4572E", "#0E1116", "#6D4AFF", "#F6F3EE"] },
  { href: "/best-colors-for/law-firm-websites", title: "Law firm website colors", meta: "6 palettes", colors: ["#1E3A5F", "#B8860B", "#F3EFE6", "#FFFFFF", "#111827"] },
  { href: "/guides/ai-website-color-strategy", title: "AI app & chatbot palettes", meta: "6 palettes", colors: ["#4F46E5", "#7C3AED", "#0D1117", "#115E59", "#D9F99D"] },
  { href: "/guides/dark-mode-color-guide", title: "Dark mode palettes", meta: "6 palettes", colors: ["#121212", "#1E1E1E", "#BB86FC", "#60A5FA", "#E0E0E0"] },
  { href: "/color-combinations/green-and-purple", title: "Green and purple", meta: "4 palettes", colors: ["#F7F5EF", "#C9B8E8", "#7D6B9E", "#A8B89A", "#3F4A3A"] },
  { href: "/color-combinations/blue-and-orange", title: "Blue and orange", meta: "4 palettes", colors: ["#0B1F3A", "#1F4E8C", "#F28C28", "#FFD8B0", "#F7F7F5"] },
  { href: "/color-combinations/red-and-black", title: "Red and black", meta: "4 palettes", colors: ["#0D0D0D", "#1F1F1F", "#C8102E", "#F2F2F2", "#FFFFFF"] },
  { href: "/tailwind-colors", title: "Tailwind color codes", meta: "Hex for every shade", colors: ["#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"] },
];

const STORIES: { href: string; title: string }[] = [
  { href: "/guides/conversion-color-strategy", title: "Building a conversion-focused color strategy" },
  { href: "/best-colors-for/luxury-brand-websites", title: "Luxury color palettes for websites" },
  { href: "/color-psychology", title: "Color psychology in web design" },
  { href: "/best-colors-for", title: "Best colors for SaaS, ecommerce, and more" },
  { href: "/accessibility", title: "Building an accessible color palette" },
  { href: "/color-combinations", title: "Color combinations that actually work" },
];

const FAQS = [
  { question: "What is HueFlow?", answer: "HueFlow (hueflow.site) is a free online color palette generator and color toolkit for designers, developers, and marketers. It brings a palette generator, color picker, color converter, WCAG contrast checker, gradient generator, color wheel, and image palette extractor together in one place." },
  { question: "Is HueFlow free?", answer: "Yes. The palette generator and every tool in the toolkit are free to use, with no account or signup required to start." },
  { question: "How do I generate a color palette with HueFlow?", answer: "Open the generator, press the spacebar or Shuffle to create a new palette, lock the colors you like, and regenerate the rest. You can also start from a mood, a base color, or an uploaded image, then export the palette as CSS variables, a Tailwind config, JSON, or a PNG image." },
  { question: "Can I get a color palette from an image?", answer: "Yes. Upload a photo to HueFlow's color palette from image tool and it extracts the dominant colors as HEX, RGB, and HSL codes that you can copy or open in the generator." },
  { question: "How do I check color contrast for accessibility?", answer: "Enter a text color and a background color in the contrast checker. HueFlow shows the WCAG contrast ratio and whether the pair passes AA (4.5:1 for normal text, 3:1 for large text) or AAA (7:1 for normal text, 4.5:1 for large text), and suggests an accessible fix when it fails." },
  { question: "How do I convert HEX to RGB, HSL, or CMYK?", answer: "Use the color converter: enter a HEX code and see the RGB and HSL values instantly, with one-click copy. CMYK and OKLCH have their own converters, such as HEX to CMYK and HEX to OKLCH." },
  { question: "Can I copy HEX, RGB, and HSL values?", answer: "Yes. Click any color anywhere on HueFlow to copy its value, or open a palette in the generator to export it in multiple formats." },
];


// Full-width #F5F5F5 band behind a section, alternating with the white page. The
// section stays inside the centred container; the band is a pseudo-element that
// spans the viewport. "isolate" keeps its -z-10 above <main>'s white background,
// and <main> clips the 100vw overflow (overflow-x-clip keeps sticky elements working).
const GRAY_BAND =
  "relative isolate py-20 before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[#f5f5f5]";

// Accent bars on the "Why HueFlow" cards.
const WHY_ACCENTS = ["#E8531F", "#1D4E89", "#3F6B3A", "#8B4A9C"];

const BASE_SWATCHES = ["#E8531F", "#1D4E89", "#3F6B3A", "#8B4A9C", "#B9924A", "#0D0D0D"];

// Scroll reveals only slide: Google's renderer doesn't scroll, so an opacity fade left most of the
// homepage at opacity 0 in the page it indexed (URL Inspection, 2026-12-09).
// The hero headline; "feel right." rests in HueFlow orange, shaded across its letters.
const HERO_HEADLINE: PaintPart[] = [
  { text: "Find colors that" },
  { text: "feel right.", gradient: ["#e8531f", "#c2410c"] },
];

const fadeUp: Variants = {
  hidden: { y: 20 },
  show: { y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-[#c2410c]">{children}</p>
  );
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="text-center">
      <motion.div variants={fadeUp}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="mx-auto mt-4 max-w-3xl text-center [text-wrap:balance] font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-[#1c1712] sm:text-[2.6rem] lg:text-[3.1rem]"
      >
        {title}
      </motion.h2>
      {body && (
        <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#1c1712]/60">
          {body}
        </motion.p>
      )}
    </motion.div>
  );
}

function buildColorSystem(baseHex: string) {
  const { h, s, l } = hexToHsl(baseHex);
  return [
    { name: "Primary", hex: baseHex },
    { name: "Secondary", hex: hslToHex((h + 28) % 360, Math.max(30, s - 10), Math.min(60, l + 4)) },
    { name: "Accent", hex: hslToHex((h + 180) % 360, Math.min(90, s + 8), l) },
    { name: "Background", hex: hslToHex(h, Math.min(s * 0.12, 10), 97) },
    { name: "Surface", hex: hslToHex(h, Math.min(s * 0.08, 8), 100) },
    { name: "Text", hex: hslToHex(h, Math.min(s * 0.25, 18), 12) },
    { name: "Success", hex: "#2E9E5B" },
    { name: "Warning", hex: "#E8A32E" },
    { name: "Error", hex: "#D8433A" },
  ];
}

export function HueFlowHomePage() {
  const [heroPalette, setHeroPalette] = useState<Palette>(DEFAULT_HERO_PALETTE);
  const [heroHoverIndex, setHeroHoverIndex] = useState<number | null>(null);
  const [stripColors, setStripColors] = useState<string[][]>(
    () => DISCOVER_COLLECTIONS.slice(0, 10).filter(c => c.colors.length).map(c => c.colors)
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [baseColor, setBaseColor] = useState(BASE_SWATCHES[0]);
  const [toolColor, setToolColor] = useState(BASE_SWATCHES[0]);
  const [activeMood, setActiveMood] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const trendingPalette = useMemo(() => generateTrendingPalettes(dayIndex(), 1)[0], []);

  const colorSystem = useMemo(() => buildColorSystem(baseColor), [baseColor]);

  const toolShades = useMemo(() => generateShades(toolColor), [toolColor]);
  const toolContrastWhite = useMemo(() => getContrastRatio(toolColor, "#ffffff"), [toolColor]);
  const toolContrastBlack = useMemo(() => getContrastRatio(toolColor, "#000000"), [toolColor]);
  const toolSystemColors = useMemo(() => {
    const { h, s, l } = hexToHsl(toolColor);
    return [
      { name: "Base",    hex: toolColor },
      { name: "Step 1",  hex: hslToHex((h + 20) % 360, s, Math.min(l + 8, 85)) },
      { name: "Step 2",  hex: hslToHex((h + 40) % 360, Math.max(s - 8, 20), l) },
      { name: "Step 3",  hex: hslToHex((h - 20 + 360) % 360, s, Math.max(l - 10, 15)) },
      { name: "Step 4",  hex: hslToHex((h - 40 + 360) % 360, Math.min(s + 8, 100), Math.min(l + 15, 88)) },
    ];
  }, [toolColor]);

  const handleGenerate = useCallback(() => {
    setHeroPalette(generateRandomPalette());
    setStripColors(Array.from({ length: 9 }, () => generateRandomPalette().colors.map(c => c.hex)));
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.code !== "Space") return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return;
      e.preventDefault();
      handleGenerate();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleGenerate]);

  async function handleCopy(key: string, hex: string) {
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1300);
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const el = document.createElement("input");
      el.value = hex;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
  }

  return (
    <main className="relative overflow-x-clip bg-white text-[#1c1712]">
      <StructuredData data={buildFaqSchema(FAQS)} />
      <Header isHome />

      <div className="relative mx-auto max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-8">
        {/* Hero + Challenge */}
        <div className="flex flex-col gap-20 pt-[9rem] pb-0">

        {/* ============ HERO ============ */}
        <section aria-labelledby="hero-heading" className="relative mx-auto w-full max-w-[1400px]">
          <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_560px] xl:gap-24">

            {/* Left: text content */}
            <motion.div initial={false} animate="show" variants={stagger} className="text-left">

              {/* Eyebrow */}
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#1c1712]/60 shadow-[0_1px_4px_rgba(28,23,18,0.06)]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d04615]" aria-hidden="true" />
                  HueFlow · Free color palette generator
                </span>
              </motion.div>

              {/* H1 */}
              <motion.h1
                id="hero-heading"
                variants={fadeUp}
                aria-label="Find colors that feel right."
                className="mt-5 font-display text-[3rem] font-bold leading-[1.02] tracking-[-0.05em] text-[#1c1712] sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.1rem]"
              >
                <PaintOnHoverText parts={HERO_HEADLINE} />
              </motion.h1>

              {/* Description */}
              <motion.p variants={fadeUp} className="mt-5 max-w-[440px] text-[1.075rem] leading-[1.7] text-[#1c1712]/60">
                HueFlow is a free color palette generator and color toolkit — create palettes, pick colors, convert HEX, RGB and HSL, and check contrast in one place.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  prefetch={false}
                  href="/generator"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(232,83,31,0.26)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_12px_32px_rgba(232,83,31,0.34)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8531f] focus-visible:ring-offset-2"
                  style={{ background: "linear-gradient(135deg, #d04615, #b93d12)" }}
                >
                  Create a palette
                </Link>
                <Link
                  prefetch={false}
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.10] bg-white px-6 py-3 text-sm font-semibold text-[#1c1712]/65 shadow-[0_1px_4px_rgba(28,23,18,0.06)] transition-all duration-200 hover:border-black/[0.18] hover:shadow-[0_4px_12px_rgba(28,23,18,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1712]/25 focus-visible:ring-offset-2"
                >
                  Explore colors →
                </Link>
              </motion.div>

              {/* Trust text */}
              <motion.p variants={fadeUp} className="mt-4 text-xs text-[#1c1712]/60">
                Free to use · No account required
              </motion.p>

              {/* Mobile color grid */}
              <motion.div
                variants={fadeUp}
                aria-hidden="true"
                className="mt-8 flex gap-1.5 h-40 overflow-hidden lg:hidden"
              >
                {stripColors.slice(0, 6).map((colors, si) => (
                  <div key={si} className="flex flex-1 flex-col gap-1.5 overflow-hidden rounded-xl">
                    {colors.map((hex, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-md"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: color grid (desktop only) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex gap-2 h-[440px] overflow-hidden w-full"
            >
              {stripColors.slice(0, 5).map((colors, si) => (
                <motion.div
                  key={si}
                  initial={false}
                  className="flex flex-1 flex-col gap-1.5 overflow-hidden rounded-xl"
                >
                  {colors.map((hex, i) => {
                    const isLight = (() => { try { const { l } = hexToHsl(hex); return l > 60; } catch { return true; } })();
                    return (
                      <button
                        key={i}
                        type="button"
                        tabIndex={-1}
                        aria-label={`Copy ${hex}`}
                        className="group/tile relative flex-1 cursor-pointer overflow-hidden rounded-lg border border-transparent transition-all duration-200 hover:scale-[1.03] hover:border-black/[0.06] hover:shadow-[0_4px_16px_rgba(28,23,18,0.14)] hover:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8531f] focus-visible:ring-offset-1"
                        style={{ backgroundColor: hex }}
                        onClick={() => handleCopy(`strip-${si}-${i}`, hex)}
                      >
                        <span
                          className={`pointer-events-none absolute inset-x-2 bottom-2 rounded-full bg-black/55 px-2 py-1 text-center font-mono text-[8px] text-white transition-opacity duration-150 ${copiedKey === `strip-${si}-${i}` ? "opacity-100" : "opacity-0 group-hover/tile:opacity-100"}`}
                        >
                          {copiedKey === `strip-${si}-${i}` ? "✓ Copied" : hex.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* The profile page links here. */}
        <div id="daily-challenge" className="w-full scroll-mt-28">
          <DailyChallengeBanner />
        </div>

        </div>{/* end min-h viewport wrapper */}

        {/* ============ PRIMARY PRODUCT SECTION ============ */}
        <section className={`mt-20 ${GRAY_BAND}`} id="tools">
          <SectionHeading eyebrow="The workspace" title="One place for everything color." body="From your first color idea to a production-ready palette." />

          {/* Live color picker for the tool previews */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {BASE_SWATCHES.map((hex) => {
              const active = toolColor.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setToolColor(hex)}
                  aria-label={`Preview tools with ${hex}`}
                  aria-pressed={active}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                    active
                      ? "scale-105 ring-2 ring-[#1c1712] ring-offset-[3px] ring-offset-[#f5f5f5]"
                      : "ring-1 ring-inset ring-black/10 hover:scale-110"
                  }`}
                  style={{ backgroundColor: hex }}
                >
                  {active && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              );
            })}
            {(() => {
              // "Custom" turns into the active (dark) pill when the colour isn't one of the presets.
              const customActive = !BASE_SWATCHES.some((h) => h.toLowerCase() === toolColor.toLowerCase());
              return (
                <label
                  className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    customActive ? "border-[#1c1712] bg-[#1c1712] text-white" : "border-black/10 bg-white text-[#1c1712]/60 hover:border-black/20 hover:text-[#1c1712]"
                  }`}
                >
                  Custom
                  <input
                    type="color"
                    value={toolColor}
                    onChange={(e) => setToolColor(e.target.value)}
                    className="h-5 w-5 cursor-pointer overflow-hidden rounded-full border-0 bg-transparent p-0"
                    aria-label="Pick a custom color for tool previews"
                  />
                </label>
              );
            })()}
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
            variants={stagger}
            className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
          >
            {/* Generator — hero card, spans 2 cols */}
            <motion.div variants={fadeUp} className="col-span-2">
              <Link
                prefetch={false}
                href="/generator"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_2px_16px_rgba(28,23,18,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(28,23,18,0.09)]"
              >
                <div className="flex flex-1 gap-1.5 overflow-hidden">
                  {toolSystemColors.map((c) => (
                    <motion.div
                      key={c.name}
                      animate={{ backgroundColor: c.hex }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="min-h-[10rem] flex-1 transition-[flex-grow] duration-500 ease-out hover:flex-[1.8] sm:min-h-[13rem]"
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.02em] text-[#1c1712]">Palette Generator</p>
                    <p className="mt-0.5 font-mono text-sm text-[#1c1712]/60">{toolColor.toUpperCase()} · {toolSystemColors.length} colors</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-black/10 px-4 py-1.5 text-sm font-medium text-[#1c1712]/60 transition-colors group-hover:border-[#e8531f]/40 group-hover:text-[#c2410c]">
                    Open →
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Color Picker — live color + formats */}
            <motion.div variants={fadeUp} className="col-span-1">
              <Link
                prefetch={false}
                href="/color-picker"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_2px_16px_rgba(28,23,18,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(28,23,18,0.09)]"
              >
                <div className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-6 sm:px-6 sm:py-8" style={{ backgroundColor: toolColor }}>
                  <div className="flex flex-col items-center gap-2">
                    <motion.p
                      key={toolColor}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-mono text-lg font-bold tracking-tight sm:text-2xl"
                      style={{ color: getContrastText(toolColor) === "light" ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.8)" }}
                    >
                      {toolColor.toUpperCase()}
                    </motion.p>
                    <motion.p
                      key={`rgb-${toolColor}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: 0.05 }}
                      className="font-mono text-xs"
                      style={{ color: getContrastText(toolColor) === "light" ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.4)" }}
                    >
                      {hexToRgbString(toolColor)}
                    </motion.p>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-5">
                  <div>
                    <p className="text-base font-semibold tracking-[-0.02em] text-[#1c1712]">Color Picker</p>
                    <p className="mt-0.5 text-sm text-[#1c1712]/60">Explore and copy precise colors.</p>
                  </div>
                  <span className="text-[#1c1712]/25 transition-colors group-hover:text-[#c2410c]">→</span>
                </div>
              </Link>
            </motion.div>

            {/* Color Converter — live values */}
            <motion.div variants={fadeUp} className="col-span-1">
              <Link
                prefetch={false}
                href="/color-converter"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_2px_16px_rgba(28,23,18,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(28,23,18,0.09)]"
              >
                <div className="flex flex-1 flex-col justify-center gap-2 bg-[#f6f5f3] px-3 py-5 sm:px-5 sm:py-6">
                  {[
                    { label: "HEX", value: toolColor.toUpperCase() },
                    { label: "RGB", value: hexToRgbString(toolColor) },
                    { label: "HSL", value: hexToHslString(toolColor) },
                  ].map((row) => (
                    <motion.div
                      key={`${row.label}-${toolColor}`}
                      initial={{ opacity: 0.6 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2 rounded-xl border border-black/8 bg-white px-3 py-2.5"
                    >
                      <span className="w-7 shrink-0 text-[9px] font-bold uppercase tracking-widest text-[#1c1712]/60">{row.label}</span>
                      <span className="min-w-0 truncate font-mono text-[10px] text-[#1c1712]/75 sm:text-xs">{row.value}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-5">
                  <div>
                    <p className="text-base font-semibold tracking-[-0.02em] text-[#1c1712]">Color Converter</p>
                    <p className="mt-0.5 text-sm text-[#1c1712]/60">HEX, RGB, HSL, and more.</p>
                  </div>
                  <span className="text-[#1c1712]/25 transition-colors group-hover:text-[#c2410c]">→</span>
                </div>
              </Link>
            </motion.div>

            {/* Contrast Checker — live WCAG data */}
            <motion.div variants={fadeUp} className="col-span-1">
              <Link
                prefetch={false}
                href="/tools/contrast"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_2px_16px_rgba(28,23,18,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(28,23,18,0.09)]"
              >
                <div className="flex flex-1 flex-col items-center justify-center gap-3 px-5 py-6" style={{ backgroundColor: toolColor }}>
                  <motion.p
                    key={`aa-text-${toolColor}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="text-3xl font-bold"
                    style={{ color: getContrastText(toolColor) === "light" ? "#ffffff" : "#1c1712" }}
                  >
                    Aa
                  </motion.p>
                  <div className="flex gap-2">
                    {(["AA", "AAA"] as const).map((level) => {
                      const ratio = toolContrastWhite;
                      const passes = level === "AA" ? ratio >= 4.5 : ratio >= 7;
                      return (
                        <span
                          key={level}
                          className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${passes ? "bg-emerald-500" : "bg-black/25"}`}
                        >
                          {level}
                        </span>
                      );
                    })}
                  </div>
                  <motion.p
                    key={`ratio-${toolColor}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="font-mono text-xs"
                    style={{ color: getContrastText(toolColor) === "light" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)" }}
                  >
                    {toolContrastWhite.toFixed(2)} : 1 vs white
                  </motion.p>
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-5">
                  <div>
                    <p className="text-base font-semibold tracking-[-0.02em] text-[#1c1712]">Contrast Checker</p>
                    <p className="mt-0.5 text-sm text-[#1c1712]/60">Make sure colors are accessible.</p>
                  </div>
                  <span className="text-[#1c1712]/25 transition-colors group-hover:text-[#c2410c]">→</span>
                </div>
              </Link>
            </motion.div>

            {/* Color Shades — live shade scale */}
            <motion.div variants={fadeUp} className="col-span-1">
              <Link
                prefetch={false}
                href="/tools/tailwind-scale"
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_2px_16px_rgba(28,23,18,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(28,23,18,0.09)]"
              >
                <div className="flex flex-1 gap-0.5 overflow-hidden">
                  {toolShades.slice(0, 7).map((s, i) => (
                    <motion.div
                      key={`${s.hex}-${i}`}
                      animate={{ backgroundColor: s.hex }}
                      transition={{ duration: 0.4, delay: i * 0.03 }}
                      className="flex-1 transition-[flex-grow] duration-500 group-hover:last:flex-[1.5]"
                    />
                  ))}
                </div>
                <div className="flex items-end justify-between gap-4 px-5 py-5">
                  <div>
                    <p className="text-base font-semibold tracking-[-0.02em] text-[#1c1712]">Color Shades</p>
                    <p className="mt-0.5 text-sm text-[#1c1712]/60">Generate tints, shades, and tones.</p>
                  </div>
                  <span className="text-[#1c1712]/25 transition-colors group-hover:text-[#c2410c]">→</span>
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* ============ DISCOVER ============ */}
        <section className="mt-28" id="discover">
          <SectionHeading eyebrow="Discover" title="Discover your next color." body="Curated palette collections, built from real color moods." />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {DISCOVER_COLLECTIONS.map((collection) => {
              const colors = collection.label === "Trending" ? trendingPalette.colors.map((c) => c.hex) : collection.colors;
              return (
                <motion.div key={collection.label} variants={fadeUp}>
                  <Link prefetch={false} href={collection.href} className="group block overflow-hidden rounded-[20px] border border-black/8 bg-white transition-shadow hover:shadow-[0_10px_30px_rgba(28,23,18,0.08)]">
                    <div className="flex h-24">
                      {colors.map((hex, i) => (
                        <div key={`${hex}-${i}`} className="flex-1 transition-transform duration-300 group-hover:scale-105" style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-sm font-medium text-[#1c1712]/80">{collection.label}</span>
                      <span className="text-[#1c1712]/60 transition-transform group-hover:translate-x-1 group-hover:text-[#c2410c]">→</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-8 text-center">
            <Link prefetch={false} href="/palettes" className="text-sm font-medium text-[#1c1712]/60 underline-offset-4 hover:text-[#c2410c] hover:underline">
              Explore all palettes →
            </Link>
          </div>

          {/* Popular searches: the shades, palette-library and color-code pages */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[13px]">
            <span className="mr-1 text-[#1c1712]/60">Popular:</span>
            {POPULAR_LINKS.map((l) => (
              <Link
                prefetch={false}
                key={l.href}
                href={l.href}
                className="flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white py-1 pl-1 pr-3 text-[#1c1712]/65 transition hover:border-[#e8531f]/40 hover:text-[#c2410c]"
              >
                <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: l.hex }} />
                {l.label}
              </Link>
            ))}
          </div>
        </section>

        {/* ============ PALETTE GUIDES ============ */}
        <section className="mt-28" id="guides">
          <SectionHeading eyebrow="Guides" title="Palettes for real websites." body="Ready-to-use palettes with hex codes, by industry, topic and color pair." />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} variants={stagger} className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {GUIDE_LINKS.map((guide) => (
              <motion.div key={guide.href} variants={fadeUp}>
                <Link prefetch={false} href={guide.href} className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-black/8 bg-white transition-shadow hover:shadow-[0_10px_30px_rgba(28,23,18,0.08)]">
                  <div className="flex h-10 sm:h-12">
                    {guide.colors.map((hex, i) => (
                      <div key={`${hex}-${i}`} className="flex-1" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-3 px-3.5 py-3 sm:px-4 sm:py-3.5">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold leading-5 text-[#1c1712] sm:text-sm">{guide.title}</p>
                      <p className="mt-0.5 text-[12px] text-[#1c1712]/60 sm:text-[13px]">{guide.meta}</p>
                    </div>
                    <span aria-hidden className="hidden text-[#1c1712]/60 transition-transform group-hover:translate-x-1 group-hover:text-[#c2410c] sm:inline">→</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============ GO DEEPER ============ */}
        <section className="mt-28" id="deeper">
          <SectionHeading eyebrow="Beyond palettes" title="Go deeper into color." />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {DEEPER_ITEMS.map((item, i) => (
              <motion.div key={item.title} variants={fadeUp}>
                <Link prefetch={false} href={item.href} className="group flex h-full flex-col rounded-[24px] border border-black/8 bg-white p-6 transition-shadow hover:shadow-[0_10px_30px_rgba(28,23,18,0.07)]">
                  <div className="mb-5 h-20 overflow-hidden rounded-xl">
                    {i === 0 && <div className="flex h-full items-center justify-center gap-2" style={{ backgroundColor: "#F5EADB" }}>
                      {["#8FA6C4", "#E3A9A0", "#C2694A"].map((h) => <span key={h} className="h-8 w-8 rounded-full" style={{ backgroundColor: h }} />)}
                    </div>}
                    {i === 1 && <div className="flex h-full">
                      {generateHarmony("#5B3DF5", "triadic").colors.map((c) => <div key={c.hex} className="flex-1" style={{ backgroundColor: c.hex }} />)}
                    </div>}
                    {i === 2 && <div className="flex h-full items-center justify-center gap-3" style={{ backgroundColor: "#1c1712" }}>
                      <span className="text-xs font-semibold text-white">AA</span>
                      <span className="text-sm font-bold text-white">Aa</span>
                      <span className="text-lg font-bold text-white">Aa</span>
                    </div>}
                    {i === 3 && <div className="flex h-full">
                      {generateShades("#E8531F").slice(0, 6).map((s) => <div key={s.hex} className="flex-1" style={{ backgroundColor: s.hex }} />)}
                    </div>}
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#1c1712]">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#1c1712]/60">{item.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1c1712]/60 transition-colors group-hover:text-[#c2410c]">
                    Explore <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============ COLOR MOODS ============ */}
        <section className={`mt-28 ${GRAY_BAND}`} id="moods">
          <SectionHeading
            eyebrow="Color & Emotion"
            title="Every palette has a feeling."
            body="Explore palettes built around how colors make you feel — then open yours in the generator."
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {COLOR_MOODS.map((mood, i) => {
              const isActive = activeMood === i;
              return (
                <button
                  key={mood.label}
                  type="button"
                  onClick={() => setActiveMood(i)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-[#1c1712] bg-[#1c1712] text-white shadow-[0_6px_18px_rgba(28,23,18,0.22)]"
                      : "border-black/[0.08] bg-white text-[#1c1712]/65 hover:border-black/20 hover:text-[#1c1712]"
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {COLOR_MOODS.map((mood, i) =>
              activeMood === i ? (
                <motion.div
                  key={mood.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8"
                >
                  <div className="overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_4px_30px_rgba(28,23,18,0.05)]">
                    <div className="flex h-44 sm:h-64">
                      {mood.colors.map((hex, ci) => (
                        <motion.div
                          key={`${hex}-${ci}`}
                          initial={{ opacity: 0, scaleY: 0.92 }}
                          animate={{ opacity: 1, scaleY: 1 }}
                          transition={{ duration: 0.4, delay: ci * 0.05, ease: [0.22, 1, 0.36, 1] }}
                          className="flex-1 origin-bottom"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                      <div>
                        <p className="text-base font-semibold text-[#1c1712]">
                          {mood.label}
                        </p>
                        <p className="mt-1 text-sm text-[#1c1712]/60">{mood.description}</p>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-4">
                        <div className="flex gap-1.5">
                          {mood.colors.map((hex) => (
                            <span
                              key={hex}
                              className="h-6 w-6 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(28,23,18,0.10)] sm:h-7 sm:w-7"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <Link
                          prefetch={false}
                          href={mood.href}
                          className="inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(232,83,31,0.22)] transition-transform hover:scale-[1.02] sm:px-5 sm:py-2.5 sm:text-sm"
                          style={{ background: "linear-gradient(135deg, #d04615, #b93d12)" }}
                        >
                          <span className="sm:hidden">Open →</span>
                          <span className="hidden sm:inline">Open in generator →</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </section>

        {/* ============ FOR YOU ============ */}
        <section className="mt-28" id="for-you">
          <SectionHeading eyebrow="For everyone" title="Built for people who work with color." />

          <div className="mt-12 divide-y divide-black/8 border-y border-black/8">
            {FOR_YOU.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                className="grid grid-cols-1 items-center gap-4 py-8 sm:grid-cols-[auto_1fr_auto] sm:gap-10"
              >
                <span className="text-sm font-mono text-[#1c1712]/60">0{index + 1}</span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[#1c1712] sm:text-3xl">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-base leading-7 text-[#1c1712]/60">{item.body}</p>
                </div>
                <Link prefetch={false} href={item.href} className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#c2410c] hover:underline underline-offset-4">
                  {item.cta} →
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ============ COLOR SYSTEM ============ */}
        <section className="mt-28" id="system">
          <SectionHeading eyebrow="Design systems" title="Start with one color. Build an entire system." body="Every palette can grow into a full set of product-ready tokens." />

          <motion.div initial={{ y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-9">
            {colorSystem.map((token) => (
              <div key={token.name} className="overflow-hidden rounded-2xl border border-black/8">
                <div className="h-20" style={{ backgroundColor: token.hex }} />
                <div className="bg-white px-3 py-2.5">
                  <p className="text-xs font-semibold text-[#1c1712]">{token.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#1c1712]/60">{token.hex.toUpperCase()}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ============ WHY HUEFLOW ============ */}
        <section className={`mt-28 ${GRAY_BAND}`} id="why">
          <SectionHeading eyebrow="Why HueFlow" title="Color should feel easier." />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {WHY_HUEFLOW.map((item, i) => (
              <motion.div key={item.title} variants={fadeUp} className="rounded-[22px] border border-black/8 bg-white p-6">
                <span className="mb-5 block h-1.5 w-10 rounded-full" style={{ backgroundColor: WHY_ACCENTS[i % WHY_ACCENTS.length] }} aria-hidden="true" />
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[#1c1712]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-[#1c1712]/60">{item.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============ STORIES / SEO CONTENT ============ */}
        <section className="mt-28">
          <SectionHeading eyebrow="Read" title="Stories behind the colors." />

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {STORIES.map((story) => (
              <motion.div key={story.href} variants={fadeUp}>
                <Link prefetch={false} href={story.href} className="group flex items-center justify-between rounded-[18px] border border-black/8 bg-white px-5 py-4 transition-colors hover:border-black/16">
                  <span className="text-sm font-medium text-[#1c1712]/75 transition-colors group-hover:text-[#1c1712]">{story.title}</span>
                  <span className="text-[#1c1712]/25 transition-transform group-hover:translate-x-1 group-hover:text-[#c2410c]">→</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="mt-28" id="faq">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:items-start">

            {/* Left — sticky heading + context */}
            <motion.div
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="lg:sticky lg:top-28"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c2410c]">FAQ</p>
              <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-[#1c1712] sm:text-[2.6rem]">
                A few things people usually ask.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#1c1712]/60">
                Can&apos;t find what you&apos;re looking for? Feel free to reach out and we&apos;ll help you out.
              </p>
            </motion.div>

            {/* Right — accordion */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
              className="flex flex-col gap-3"
            >
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <motion.div key={faq.question} variants={fadeUp}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className={`w-full rounded-[18px] border px-6 py-5 text-left transition-all duration-200 ${
                        isOpen
                          ? "border-[#e8531f]/20 bg-white shadow-[0_4px_20px_rgba(28,23,18,0.06)]"
                          : "border-black/8 bg-white hover:border-black/14 hover:shadow-[0_2px_12px_rgba(28,23,18,0.05)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-6">
                        <h3 className={`text-base font-semibold transition-colors ${isOpen ? "text-[#1c1712]" : "text-[#1c1712]/80"} sm:text-[1.05rem]`}>
                          {faq.question}
                        </h3>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "border-[#e8531f]/30 bg-[#e8531f]/8 text-[#c2410c] rotate-180"
                              : "border-black/10 bg-transparent text-[#1c1712]/60"
                          }`}
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </span>
                      </div>
                      {/* Closed answers stay in the HTML, so search engines get the same text the
                          FAQ structured data carries; "invisible" keeps them from screen readers. */}
                      <div
                        className={`grid transition-[grid-template-rows,margin] duration-300 motion-reduce:transition-none ${
                          isOpen ? "mt-3.5 grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <p
                          className={`min-h-0 overflow-hidden text-sm leading-7 text-[#1c1712]/60 transition-[visibility] duration-300 motion-reduce:transition-none ${
                            isOpen ? "visible" : "invisible"
                          }`}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="mt-28">
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[32px]"
            style={{ background: "linear-gradient(155deg, #FF8A5A 0%, #E8531F 55%, #C23A10 100%)" }}
          >
            {/* Decorative blurred glow blobs */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full opacity-30" style={{ background: "radial-gradient(circle, #FFB38A 0%, transparent 70%)" }} />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #FF6020 0%, transparent 70%)" }} />

            <div className="relative flex flex-col items-center px-8 pb-10 pt-12 text-center sm:px-12 sm:pb-12 sm:pt-14">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Start creating
              </div>

              {/* Headline */}
              <h2 className="mx-auto mt-5 max-w-xl font-display text-[2.2rem] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-[3rem] lg:text-[3.4rem]">
                Your colors are waiting.
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-white/65">
                Build a palette, check contrast, generate shades — all in one place, for free.
              </p>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  prefetch={false}
                  href="/generator"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#C23A10] shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Create a palette
                </Link>
                <Link
                  prefetch={false}
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/18"
                >
                  Explore colors →
                </Link>
              </div>

            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}

function hexToRgbString(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHslString(hex: string): string {
  const { h, s, l } = hexToHsl(hex);
  return `hsl(${h}, ${s}%, ${l}%)`;
}
