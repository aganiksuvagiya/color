// Turns the raw readings from extract.ts into the report the page shows: a ranked palette,
// primary / secondary / accent picks with their evidence, and text, background and button colors.

import { getContrastRatio } from "@/lib/accessibility";
import { parseHex, rgbToOklab, rgbToOklch } from "@/lib/color-convert";
import type {
  BackgroundColor,
  BrandColor,
  ButtonColor,
  ColorRole,
  PaletteColor,
  RawSiteColors,
  SiteColorReport,
  Tally,
  TextColor,
} from "./types";

const SAME_COLOR = 0.018; // OKLab distance under which two colors count as one
const PALETTE_SIZE = 12;

const labCache = new Map<string, { L: number; a: number; b: number }>();
const lab = (hex: string) => {
  let v = labCache.get(hex);
  if (!v) labCache.set(hex, (v = rgbToOklab(parseHex(hex)!)));
  return v;
};
const lch = (hex: string) => rgbToOklch(parseHex(hex)!);
const distance = (x: string, y: string) => {
  const a = lab(x);
  const b = lab(y);
  return Math.hypot(a.L - b.L, a.a - b.a, a.b - b.b);
};
const hueGap = (x: string, y: string) => {
  const d = Math.abs(lch(x).h - lch(y).h) % 360;
  return d > 180 ? 360 - d : d;
};
const isBrandChroma = (hex: string) => {
  const { l, c } = lch(hex);
  return c >= 0.045 && l > 0.15 && l < 0.95;
};
const total = (tally: Tally) => Object.values(tally).reduce((s, v) => s + v, 0);
const entries = (tally: Tally) => Object.entries(tally).sort((a, b) => b[1] - a[1]);
const merge = (...tallies: Tally[]) => {
  const out: Tally = {};
  for (const t of tallies) for (const [hex, w] of Object.entries(t)) out[hex] = (out[hex] ?? 0) + w;
  return out;
};
const bestTextOn = (bg: string) => (getContrastRatio("#FFFFFF", bg) >= getContrastRatio("#111111", bg) ? "#FFFFFF" : "#111111");

type Cluster = { hex: string; weight: number; roles: Set<ColorRole> };

export function summarizeSiteColors(raw: RawSiteColors): SiteColorReport {
  const shell = raw.stats.scriptShell;
  const buttonBg: Tally = {};
  const buttonText: Tally = {};
  const buttonBorder: Tally = {};
  for (const b of raw.buttons) {
    if (b.background) buttonBg[b.background] = (buttonBg[b.background] ?? 0) + b.area;
    else if (b.border) {
      // Outline buttons: the brand color is usually the label, the border often a pale tint of it.
      const brand = isBrandChroma(b.text) || !isBrandChroma(b.border) ? b.text : b.border;
      buttonBg[brand] = (buttonBg[brand] ?? 0) + b.area * 0.6;
    }
    buttonText[b.text] = (buttonText[b.text] ?? 0) + b.area;
    if (b.border) buttonBorder[b.border] = (buttonBorder[b.border] ?? 0) + b.area;
  }
  const rulesUsed = merge(...Object.values(raw.rulesUsed));
  const rulesUnused = merge(...Object.values(raw.rulesUnused));

  // Each source gets a fixed share of the palette weight, split by how much it uses each color.
  const sources: Array<[Tally, number, ColorRole]> = [
    [raw.areas, 45, "background"],
    [raw.text.body, 14, "text"],
    [raw.text.heading, 6, "heading"],
    [raw.text.link, 4, "link"],
    [buttonBg, 7, "button"],
    [buttonText, 2, "button"],
    [buttonBorder, 1, "button"],
    [raw.borders, 3, "border"],
    [raw.graphics, 4, "graphic"],
    [rulesUsed, shell ? 20 : 10, "stylesheet"],
    [rulesUnused, shell ? 15 : 2, "stylesheet"],
  ];
  const weights = new Map<string, { weight: number; roles: Set<ColorRole> }>();
  for (const [tally, budget, role] of sources) {
    const sum = total(tally);
    if (!sum) continue;
    for (const [hex, w] of Object.entries(tally)) {
      const item = weights.get(hex) ?? { weight: 0, roles: new Set<ColorRole>() };
      item.weight += (budget * w) / sum;
      item.roles.add(role);
      weights.set(hex, item);
    }
  }

  // Merge near-identical colors; the heaviest member names the group.
  const clusters: Cluster[] = [];
  const repOf = new Map<string, string>();
  for (const [hex, item] of [...weights].sort((a, b) => b[1].weight - a[1].weight)) {
    const home = clusters.find((c) => distance(c.hex, hex) < SAME_COLOR);
    if (home) {
      home.weight += item.weight;
      item.roles.forEach((r) => home.roles.add(r));
      repOf.set(hex, home.hex);
    } else {
      clusters.push({ hex, weight: item.weight, roles: new Set(item.roles) });
      repOf.set(hex, hex);
    }
  }
  clusters.sort((a, b) => b.weight - a.weight);
  const rep = (hex: string) => repOf.get(hex) ?? hex;
  const byRep = (tally: Tally) => {
    const out: Tally = {};
    for (const [hex, w] of Object.entries(tally)) out[rep(hex)] = (out[rep(hex)] ?? 0) + w;
    return out;
  };
  const fractions = (tally: Tally) => {
    const grouped = byRep(tally);
    const sum = total(grouped);
    const out: Tally = {};
    for (const [hex, w] of Object.entries(grouped)) out[hex] = sum ? w / sum : 0;
    return out;
  };

  const totalWeight = clusters.reduce((s, c) => s + c.weight, 0) || 1;
  const roleOrder: ColorRole[] = ["background", "text", "heading", "link", "button", "graphic", "border", "stylesheet"];
  const palette: PaletteColor[] = clusters
    .filter((c) => c.weight / totalWeight >= 0.005)
    .slice(0, PALETTE_SIZE)
    .map((c) => ({ hex: c.hex, share: c.weight / totalWeight, roles: roleOrder.filter((r) => c.roles.has(r)) }));

  // ── Backgrounds ──
  const areaShares = fractions(raw.areas);
  let backgrounds: BackgroundColor[] = entries(areaShares)
    .filter(([, share]) => share >= 0.01)
    .slice(0, 6)
    .map(([hex, share], i) => ({ hex, share, label: i === 0 ? "Main background" : backgroundLabel(hex) }));
  if (!backgrounds.length) {
    const fromCss = fractions(merge(raw.rulesUsed.background, raw.rulesUnused.background));
    backgrounds = [
      { hex: raw.pageBackground, share: 0, label: "Main background" },
      ...entries(fromCss)
        .filter(([hex]) => hex !== raw.pageBackground)
        .slice(0, 4)
        .map(([hex]) => ({ hex, share: 0, label: `${backgroundLabel(hex)} (from CSS)` })),
    ];
  }
  const mainBackground = backgrounds[0]?.hex ?? raw.pageBackground;

  // ── Text ──
  const text = summarizeText(raw, rep);

  // ── Buttons ──
  const buttonCount = raw.buttons.reduce((s, b) => s + b.count, 0);
  let buttons: ButtonColor[] = raw.buttons.slice(0, 4).map((b) => ({
    ...b,
    share: buttonCount ? b.count / buttonCount : 0,
    contrast: getContrastRatio(b.text, b.background ?? b.surface),
    fromCss: false,
  }));
  if (!buttons.length) {
    buttons = entries(byRep(raw.ruleButtons))
      .filter(([hex]) => distance(hex, mainBackground) > 0.05)
      .slice(0, 3)
      .map(([hex]) => {
        const label = bestTextOn(hex);
        return {
          background: hex,
          text: label,
          border: null,
          surface: mainBackground,
          radius: "8px",
          fontWeight: "600",
          label: "Button",
          count: 0,
          area: 0,
          share: 0,
          contrast: getContrastRatio(label, hex),
          fromCss: true,
        };
      });
  }

  // ── Primary / secondary / accent ──
  const evidence = {
    buttons: fractions(buttonBg),
    links: fractions(raw.text.link),
    headings: fractions(raw.text.heading),
    bodyText: fractions(raw.text.body),
    areas: areaShares,
    graphics: fractions(raw.graphics),
    ruleButtons: fractions(raw.ruleButtons),
    rulesUsed: fractions(rulesUsed),
    rulesUnused: fractions(rulesUnused),
  };
  const buttonCounts: Tally = {};
  for (const b of raw.buttons) {
    const hex = b.background ?? (isBrandChroma(b.text) || !b.border || !isBrandChroma(b.border) ? b.text : b.border);
    buttonCounts[hex] = (buttonCounts[hex] ?? 0) + b.count;
  }
  const buttonsByRep = byRep(buttonCounts);
  const theme = raw.themeColor ? rep(raw.themeColor) : null;
  const named = (pattern: RegExp) => {
    const out = new Map<string, string>();
    for (const v of raw.variables) if (pattern.test(v.name.toLowerCase()) && !out.has(rep(v.hex))) out.set(rep(v.hex), v.name);
    return out;
  };
  const primaryVars = named(/(^|[-_])(primary|brand)([-_]|$)/);
  const secondaryVars = named(/(^|[-_])secondary([-_]|$)/);
  const accentVars = named(/(^|[-_])(accent|highlight)([-_]|$)/);

  const score = (hex: string, role: "primary" | "secondary" | "accent") => {
    const reasons: Array<[number, string]> = [];
    const push = (points: number, why: string) => points > 0 && reasons.push([points, why]);
    const chromatic = isBrandChroma(hex);
    const buttonsHere = Math.round(buttonsByRep[hex] ?? 0);
    const area = evidence.areas[hex] ?? 0;
    push(40 * (evidence.buttons[hex] ?? 0), buttonsHere <= 1 ? "Button color" : `Used on ${buttonsHere} buttons`);
    push(12 * (evidence.ruleButtons[hex] ?? 0), "Button color in the CSS");
    if (theme === hex) push(12, "Matches the site's theme-color tag");
    if (chromatic) {
      push(18 * (evidence.links[hex] ?? 0), "Link color");
      push(10 * (evidence.headings[hex] ?? 0), "Heading color");
      push(30 * Math.min(area, 0.5), `Covers ${Math.max(1, Math.round(area * 100))}% of the page`);
      push(14 * (evidence.graphics[hex] ?? 0), "Logo and icon color");
      push(10 * (evidence.rulesUsed[hex] ?? 0), "Used across the stylesheets");
      push((shell ? 10 : 4) * (evidence.rulesUnused[hex] ?? 0), "Defined in the stylesheets");
      const onPage = (evidence.buttons[hex] ?? 0) + (evidence.links[hex] ?? 0) + area + (evidence.graphics[hex] ?? 0) + (evidence.rulesUsed[hex] ?? 0) > 0;
      const vars = role === "primary" ? primaryVars : role === "secondary" ? secondaryVars : accentVars;
      const varName = vars.get(hex);
      if (varName) push(onPage ? 15 : 6, `Named ${varName} in the CSS`);
    } else {
      // Gray links, icons and body text are ordinary ink, not branding. A neutral counts when it
      // fills buttons, large dark sections or the headings.
      if (lch(hex).l < 0.4) push(30 * Math.min(area, 0.5), `Covers ${Math.max(1, Math.round(area * 100))}% of the page`);
      push(6 * (evidence.headings[hex] ?? 0), "Heading color");
      push(3 * (evidence.bodyText[hex] ?? 0), "Main text color");
    }
    const points = reasons.reduce((s, [p]) => s + p, 0);
    return { points, reasons: reasons.sort((a, b) => b[0] - a[0]).filter(([p]) => p >= points * 0.15).slice(0, 2).map(([, why]) => why) };
  };

  const candidates = clusters
    .map((c) => c.hex)
    .filter((hex) => hex !== rep(mainBackground) && lch(hex).l < 0.96);
  const pick = (role: "primary" | "secondary" | "accent", taken: string[], allowNeutral: boolean): BrandColor | null => {
    let best: { hex: string; value: number; reasons: string[] } | null = null;
    for (const hex of candidates) {
      if (taken.includes(hex)) continue;
      const distinct = taken.every(
        (t) => distance(hex, t) > 0.08 && (!isBrandChroma(t) || !isBrandChroma(hex) || hueGap(hex, t) >= 20 || Math.abs(lch(hex).l - lch(t).l) >= 0.2),
      );
      if (!distinct) continue;
      const chromatic = isBrandChroma(hex);
      if (!chromatic && !allowNeutral) continue;
      const { points, reasons } = score(hex, role);
      // Pale neutrals are almost always surfaces, not brand colors.
      const value = points * (chromatic ? 1 : lch(hex).l > 0.85 ? 0.15 : 0.6);
      if (value > 0.4 && (!best || value > best.value)) best = { hex, value, reasons };
    }
    return best ? { hex: best.hex, reasons: best.reasons, neutral: !isBrandChroma(best.hex) } : null;
  };

  const primary = pick("primary", [], true);
  const secondary = primary ? pick("secondary", [primary.hex], true) : null;
  const accent = primary && secondary ? pick("accent", [primary.hex, secondary.hex], false) : null;

  // ── Notes ──
  const notes: string[] = [];
  if (shell) notes.push("Most of this page is drawn by JavaScript, so these colors come mainly from its stylesheets and are less exact than usual.");
  if (raw.stats.stylesheetsFailed) {
    const n = raw.stats.stylesheetsFailed;
    notes.push(`${n} stylesheet${n === 1 ? "" : "s"} couldn't be loaded, so a few colors may be missing.`);
  }

  return {
    url: raw.url,
    title: raw.title,
    pageBackground: mainBackground,
    palette,
    primary,
    secondary,
    accent,
    text,
    backgrounds,
    buttons,
    notes,
  };
}

function backgroundLabel(hex: string) {
  const { l, c } = lch(hex);
  if (c >= 0.05 && l > 0.2 && l < 0.95) return "Brand sections";
  if (l < 0.35) return "Dark sections";
  if (l > 0.9) return "Light sections & cards";
  return "Sections";
}

function summarizeText(raw: RawSiteColors, rep: (hex: string) => string): TextColor[] {
  type Group = { hex: string; chars: number; body: number; heading: number; link: number; on: Tally };
  const groups = new Map<string, Group>();
  for (const kind of ["body", "heading", "link"] as const) {
    for (const [hex, chars] of Object.entries(raw.text[kind])) {
      const key = rep(hex);
      const g = groups.get(key) ?? { hex: key, chars: 0, body: 0, heading: 0, link: 0, on: {} };
      g.chars += chars;
      g[kind] += chars;
      for (const [bg, w] of Object.entries(raw.textOn[hex] ?? {})) g.on[bg] = (g.on[bg] ?? 0) + w;
      groups.set(key, g);
    }
  }
  const all = [...groups.values()].sort((a, b) => b.chars - a.chars);
  const sum = all.reduce((s, g) => s + g.chars, 0);

  if (!sum) {
    const fromCss = merge(raw.rulesUsed.text, raw.rulesUnused.text);
    return entries(fromCss)
      .filter(([hex]) => distance(hex, raw.pageBackground) > 0.05)
      .slice(0, 4)
      .map(([hex], i) => ({
        hex,
        label: i === 0 ? "Text (from CSS)" : "Other text (from CSS)",
        share: 0,
        background: raw.pageBackground,
        contrast: getContrastRatio(hex, raw.pageBackground),
      }));
  }

  const used = new Set<string>();
  let mainBody: string | null = null;
  const out: TextColor[] = [];
  for (const g of all) {
    if (g.chars / sum < 0.015 || out.length >= 6) break;
    let background: string | null = entries(g.on)[0]?.[0] ?? null;
    // Text that barely differs from the background found behind it really sits on a photo,
    // video or an overlapping layer, so that background is wrong: drop it.
    if (background && getContrastRatio(g.hex, background) < 1.5) background = null;
    const kind = g.heading > g.body && g.heading >= g.link ? "heading" : g.link > g.body ? "link" : "body";
    let label: string;
    const onDark = background === null ? lch(g.hex).l > 0.8 : lch(background).l < 0.4;
    if (kind === "heading") label = onDark ? "Headings on dark sections" : used.has("Headings") ? "Other headings" : "Headings";
    else if (kind === "link") label = onDark ? "Links on dark sections" : used.has("Links") ? "Other links" : "Links";
    else if (!mainBody) {
      label = "Body text";
      mainBody = g.hex;
    } else if (onDark) label = background ? "Text on dark sections" : "Text on images & dark sections";
    else if (lch(g.hex).l > lch(mainBody).l + 0.08) label = "Muted text";
    else label = "Secondary text";
    if (used.has(label)) continue; // one row per role; the palette still lists every color
    used.add(label);
    out.push({ hex: g.hex, label, share: g.chars / sum, background, contrast: background ? getContrastRatio(g.hex, background) : null });
  }
  return out;
}
