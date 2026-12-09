// Browser-only: reads the colors a website really uses.
//
// The page's HTML and stylesheets come through /api/site-source (a plain pass-through, so the
// Worker spends almost no CPU). The page is then rebuilt in a hidden, sandboxed iframe with
// every stylesheet inlined and a CSP that blocks all scripts and outside requests, and the
// browser's own style engine says which colors land on backgrounds, text, buttons and logos.

import { getContrastRatio } from "@/lib/accessibility";
import { parseHex, rgbToHex } from "@/lib/color-convert";
import type { ButtonStyle, RawSiteColors, RuleGroup, Tally, TextKind } from "./types";

type Rgb = { r: number; g: number; b: number };
type Rgba = Rgb & { a: number };

export type ExtractStage = "page" | "styles" | "render" | "analyze";

export class SiteColorError extends Error {}

const MAX_STYLESHEETS = 14;
const MAX_IMPORTS = 6;
const MAX_RULES = 60_000;
const MAX_TEXT_NODES = 6_000;
const MAX_ELEMENTS = 4_000;
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 900;
const MAX_PAGE_HEIGHT = 6_300;
const GRID = 40;

const WHITE: Rgb = { r: 255, g: 255, b: 255 };
const FRAME_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:";
// Some pages stay hidden until their JavaScript runs, and animations would freeze colors mid-fade.
const FRAME_FIXES =
  ":root{color-scheme:light}html{scroll-behavior:auto!important}html,body{visibility:visible!important;opacity:1!important}*,*::before,*::after{animation:none!important;transition:none!important}";
const BUTTON_SELECTOR =
  'button, [role="button"], input[type="submit"], input[type="button"], a[class*="btn" i], a[class*="button" i], a[class*="cta" i]';
const MEDIA_TAGS = new Set(["IMG", "PICTURE", "VIDEO", "CANVAS", "IFRAME", "OBJECT", "EMBED"]);
const NOT_COLORS = new Set(["transparent", "currentcolor", "inherit", "initial", "unset", "revert", "revert-layer", "none", "auto"]);
const SEMANTIC_VAR = /(^|[-_])(primary|secondary|accent|brand|highlight)([-_]|$)/;
// Component and state tokens (--button-secondary-border, --link-primary-hover...) aren't brand colors.
const COMPONENT_VAR = /border|shadow|outline|ring|subdued|foreground|disabled|hover|focus|active|pressed|inverse|contrast|text|button|btn|input|link|nav|card|badge|alert|chip|tooltip|toast|menu|scrollbar|selection|placeholder|icon|overlay|label|status|success|warning|danger|error|info|font|glyph|accordion|toggle|tab|modal|dialog|header|footer|hero|banner|control|radio|checkbox|checked|switch|slider|progress/;
const NOT_A_BASE_SHADE = /(^|[-_])(fg|foreground|text|on|contrast|inverse|hover|active|focus|pressed|disabled|light|lighter|lightest|dark|darker|darkest|subtle|muted|soft|bg|background|border|ring|shadow|rgb|hsl|h|s|l|alpha|opacity|50|100|200|300|400|700|800|900|950)([-_]|$)/;

const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
const toHex = (c: Rgb) => rgbToHex(c);
const add = (tally: Tally, hex: string, weight = 1) => {
  tally[hex] = (tally[hex] ?? 0) + weight;
};
const emptyGroups = (): Record<RuleGroup, Tally> => ({ text: {}, background: {}, border: {}, other: {} });

function over(fg: Rgba, bg: Rgb): Rgb {
  if (fg.a >= 0.999) return fg;
  return {
    r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)),
    g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)),
    b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)),
  };
}

// ── Fetching ────────────────────────────────────────────────────────────────

async function fetchSource(url: string, kind: "html" | "css", signal: AbortSignal) {
  let res: Response;
  try {
    res = await fetch(`/api/site-source?kind=${kind}&url=${encodeURIComponent(url)}`, { signal });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new SiteColorError("Couldn't connect. Check your internet connection and try again.");
  }
  if (!res.ok) {
    let message = "Couldn't load that page.";
    try {
      const data = (await res.json()) as { error?: string };
      if (data.error) message = data.error;
    } catch {
      // not JSON: keep the generic message
    }
    throw new SiteColorError(message);
  }
  return { text: await res.text(), finalUrl: res.headers.get("x-final-url") ?? url };
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

// Font services only serve @font-face rules: no colors, so they don't take a stylesheet slot.
const FONT_CSS = /^https?:\/\/(fonts\.googleapis\.com|fonts\.bunny\.net|use\.typekit\.net|p\.typekit\.net|fonts\.cdnfonts\.com)\//i;

const IMPORT_RULE = /@import\s+(?:url\(\s*)?["']?([^"')\s;]+)["']?\s*\)?([^;]*);/gi;

function isChallengePage(html: string, doc: Document) {
  const title = doc.title.trim().toLowerCase();
  return (
    /_cf_chl_opt|cf-browser-verification/.test(html) ||
    ["just a moment...", "attention required! | cloudflare", "access denied", "verify you are human"].includes(title)
  );
}

type SheetSource = { url?: string; css?: string; media: string; base: string };

/** Stylesheets in document order: <link rel="stylesheet">, preloaded styles and <style> blocks. */
function findStylesheets(doc: Document, pageUrl: string): SheetSource[] {
  let base = pageUrl;
  const baseHref = doc.querySelector("base[href]")?.getAttribute("href");
  if (baseHref) {
    try {
      base = new URL(baseHref, pageUrl).href;
    } catch {
      // keep the page URL
    }
  }

  const seen = new Set<string>();
  const sources: SheetSource[] = [];
  for (const node of Array.from(doc.querySelectorAll("link, style"))) {
    let media = (node.getAttribute("media") ?? "").trim();
    // The async-CSS trick (media="print" onload="this.media='all'") applies to every screen.
    if (/^print$/i.test(media)) {
      if (!node.hasAttribute("onload")) continue;
      media = "";
    }
    if (node.tagName === "STYLE") {
      sources.push({ css: node.textContent ?? "", media, base });
      continue;
    }
    const rel = (node.getAttribute("rel") ?? "").toLowerCase().split(/\s+/);
    const isSheet = rel.includes("stylesheet") && !rel.includes("alternate");
    const isPreload = rel.includes("preload") && (node.getAttribute("as") ?? "").toLowerCase() === "style";
    const href = node.getAttribute("href");
    if ((!isSheet && !isPreload) || !href || node.hasAttribute("disabled")) continue;
    let url: string;
    try {
      url = new URL(href, base).href;
    } catch {
      continue;
    }
    if (!/^https?:/.test(url) || FONT_CSS.test(url) || seen.has(url)) continue;
    seen.add(url);
    sources.push({ url, media, base });
  }
  return sources;
}

async function loadStylesheets(sources: SheetSource[], signal: AbortSignal) {
  const remote = sources.filter((s) => s.url).slice(0, MAX_STYLESHEETS);
  const keep = new Set(remote);
  const list = sources.filter((s) => s.css !== undefined || keep.has(s));
  let failed = 0;

  await mapLimit(remote, 6, async (source) => {
    try {
      const { text, finalUrl } = await fetchSource(source.url!, "css", signal);
      source.css = text;
      source.base = finalUrl;
    } catch (error) {
      if (signal.aborted) throw error;
      failed++;
      source.css = "";
    }
  });

  // One level of @import, which CSP would block inside the frame.
  let imports = 0;
  await mapLimit(list, 4, async (source) => {
    const css = source.css ?? "";
    const parts: string[] = [];
    for (const match of css.matchAll(IMPORT_RULE)) {
      if (imports >= MAX_IMPORTS) break;
      if (/\bprint\b/i.test(match[2]) && !/\bscreen\b/i.test(match[2])) continue;
      let importUrl: string;
      try {
        importUrl = new URL(match[1], source.base).href;
      } catch {
        continue;
      }
      if (FONT_CSS.test(importUrl)) continue;
      imports++;
      try {
        const { text } = await fetchSource(importUrl, "css", signal);
        parts.push(text.replace(IMPORT_RULE, ""));
      } catch (error) {
        if (signal.aborted) throw error;
        failed++;
      }
    }
    source.css = parts.join("\n") + css.replace(IMPORT_RULE, "");
  });

  return { sheets: list.filter((s) => s.css), loaded: remote.length - failed, failed };
}

// ── The sandboxed frame ─────────────────────────────────────────────────────

/**
 * Pins the page to its light theme whatever the visitor's system setting: dark-scheme media
 * queries never match, light ones always do, and "light dark" color-scheme becomes "light".
 */
function forceLight(css: string) {
  return css
    .replace(/prefers-color-scheme\s*:\s*dark/gi, "max-width:0px")
    .replace(/prefers-color-scheme\s*:\s*light/gi, "min-width:0px")
    .replace(/color-scheme\s*:\s*(light\s+dark|dark\s+light|normal)\b/gi, "color-scheme:light");
}

const BLANK_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * The frame's CSP would block every image and font anyway, but each blocked request logs an
 * error in the visitor's console. Pointing them at an empty data: URL keeps the console clean
 * (and an element with a url() background still reads as an image area).
 */
function stripUrls(css: string) {
  return css
    .replace(/@font-face\s*\{[^}]*\}/gi, "")
    .replace(/url\(\s*(?:"[^"]*"|'[^']*'|[^)]*)\s*\)/gi, (match) => (/^url\(\s*["']?data:/i.test(match) ? match : "url(data:,)"));
}

function buildFrameMarkup(doc: Document, sheets: SheetSource[]) {
  doc.querySelectorAll("[src], [srcset], [poster], use[href], image[href]").forEach((el) => {
    el.removeAttribute("srcset");
    el.removeAttribute("sizes");
    el.removeAttribute("poster");
    if (el.tagName === "IMG" || el.tagName === "INPUT") el.setAttribute("src", BLANK_IMAGE);
    else el.removeAttribute("src");
    const href = el.getAttribute("href");
    if (href && !href.startsWith("#") && (el.tagName.toLowerCase() === "use" || el.tagName.toLowerCase() === "image")) el.removeAttribute("href");
  });
  doc.querySelectorAll("[style]").forEach((el) => {
    const inline = el.getAttribute("style") ?? "";
    if (/url\(/i.test(inline)) el.setAttribute("style", stripUrls(inline));
  });
  doc.querySelectorAll('meta[name="color-scheme" i]').forEach((meta) => {
    if (/light/i.test(meta.getAttribute("content") ?? "")) meta.setAttribute("content", "light");
  });
  doc
    .querySelectorAll("script, noscript, template, iframe, frame, frameset, object, embed, base, link, style, meta[http-equiv]")
    .forEach((node) => node.remove());

  const head = doc.head ?? doc.documentElement.insertBefore(doc.createElement("head"), doc.body);
  const csp = doc.createElement("meta");
  csp.httpEquiv = "Content-Security-Policy";
  csp.content = FRAME_CSP;
  head.prepend(csp);

  for (const sheet of sheets) {
    const style = doc.createElement("style");
    if (sheet.media) style.setAttribute("media", forceLight(sheet.media));
    style.textContent = stripUrls(forceLight(sheet.css ?? "")).replace(/<\/style/gi, "<\\/style");
    head.append(style);
  }
  const html = doc.documentElement;
  const themeAttr = /\[data-(bs-theme|theme|mode|color-scheme|color-mode)\s*=\s*["']?light/i.exec(sheets.map((x) => x.css ?? "").join("\n"));
  if (themeAttr && !html.hasAttribute(`data-${themeAttr[1]}`)) html.setAttribute(`data-${themeAttr[1]}`, "light");

  const fixes = doc.createElement("style");
  fixes.textContent = FRAME_FIXES;
  head.append(fixes);

  return `<!DOCTYPE html>${doc.documentElement.outerHTML}`;
}

function mountFrame(markup: string, signal: AbortSignal) {
  const frame = document.createElement("iframe");
  const fail = (reason: unknown, reject: (reason: unknown) => void) => {
    frame.remove();
    reject(reason);
  };
  // Same origin so this page can read the frame's styles; no allow-scripts, so nothing in it runs.
  frame.setAttribute("sandbox", "allow-same-origin");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.title = "Website color analysis";
  frame.style.cssText = `position:fixed;left:-20000px;top:0;width:${FRAME_WIDTH}px;height:${FRAME_HEIGHT}px;border:0;opacity:0;pointer-events:none;color-scheme:light`;

  return new Promise<HTMLIFrameElement>((resolve, reject) => {
    const timer = setTimeout(() => fail(new SiteColorError("The page took too long to render."), reject), 20_000);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      fail(signal.reason, reject);
    });
    frame.addEventListener(
      "load",
      () => {
        clearTimeout(timer);
        resolve(frame);
      },
      { once: true },
    );
    frame.srcdoc = markup;
    document.body.appendChild(frame);
  });
}

// ── Color reading ───────────────────────────────────────────────────────────

function parseSerialized(value: string): Rgba | null {
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/.exec(value);
  if (rgb) {
    let a = rgb[4] === undefined ? 1 : parseFloat(rgb[4]);
    if (rgb[5]) a /= 100;
    return { r: Math.round(+rgb[1]), g: Math.round(+rgb[2]), b: Math.round(+rgb[3]), a };
  }
  if (/^#[0-9a-f]{3,8}$/.test(value)) {
    const parsed = parseHex(value);
    return parsed ? { r: parsed.r, g: parsed.g, b: parsed.b, a: parsed.a ?? 1 } : null;
  }
  return null;
}

/** Any CSS color string → RGBA, using the browser's own parser (named, hsl, oklch, color-mix...). */
function createColorReader() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const cache = new Map<string, Rgba | null>();

  return (input: string): Rgba | null => {
    const value = input.trim().toLowerCase();
    if (!value || NOT_COLORS.has(value) || value.includes("var(")) return null;
    const cached = cache.get(value);
    if (cached !== undefined) return cached;

    let color = parseSerialized(value);
    if (!color && ctx) {
      // An invalid value leaves fillStyle unchanged, so two different starting points disagree.
      ctx.fillStyle = "#000000";
      ctx.fillStyle = value;
      const first = String(ctx.fillStyle);
      ctx.fillStyle = "#ffffff";
      ctx.fillStyle = value;
      if (first === String(ctx.fillStyle)) {
        color = parseSerialized(first);
        if (!color) {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
          color = { r, g, b, a: a / 255 };
        }
      }
    }
    cache.set(value, color);
    return color;
  };
}

/** Pulls color values out of a declaration: functions, hex codes and bare words (checked later). */
function colorTokens(value: string): string[] {
  const tokens: string[] = [];
  let rest = "";
  let i = 0;
  const fn = /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\(/gi;
  let match: RegExpExecArray | null;
  while ((match = fn.exec(value))) {
    if (match.index < i) continue;
    let depth = 0;
    let j = match.index + match[0].length - 1;
    for (; j < value.length; j++) {
      if (value[j] === "(") depth++;
      else if (value[j] === ")" && --depth === 0) break;
    }
    rest += value.slice(i, match.index) + " ";
    let token = value.slice(match.index, j + 1);
    if (match[1].toLowerCase() === "light-dark") token = firstArgument(token);
    tokens.push(token);
    i = j + 1;
    fn.lastIndex = i;
  }
  rest += value.slice(i);
  for (const hex of rest.matchAll(/#[0-9a-f]{3,8}\b/gi)) tokens.push(hex[0]);
  for (const word of rest.matchAll(/(?<![-\w#.])[a-z]{3,20}(?![-\w(])/gi)) tokens.push(word[0]);
  return tokens;
}

function firstArgument(call: string) {
  const inner = call.slice(call.indexOf("(") + 1, -1);
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    if (inner[i] === "(") depth++;
    else if (inner[i] === ")") depth--;
    else if (inner[i] === "," && depth === 0) return inner.slice(0, i).trim();
  }
  return inner.trim();
}

/** Replaces var(--x, fallback) with values from `lookup`; null when something can't be resolved. */
function substituteVars(value: string, lookup: (name: string) => string | undefined, depth = 0): string | null {
  if (!value.includes("var(")) return value;
  if (depth > 6) return null;
  let out = "";
  let i = 0;
  for (;;) {
    const start = value.indexOf("var(", i);
    if (start === -1) return out + value.slice(i);
    out += value.slice(i, start);
    let parens = 0;
    let comma = -1;
    let j = start + 3;
    for (; j < value.length; j++) {
      const ch = value[j];
      if (ch === "(") parens++;
      else if (ch === ")" && --parens === 0) break;
      else if (ch === "," && parens === 1 && comma === -1) comma = j;
    }
    if (j >= value.length) return null;
    const name = value.slice(start + 4, comma === -1 ? j : comma).trim();
    let replacement = lookup(name);
    if (!replacement) replacement = comma === -1 ? undefined : value.slice(comma + 1, j).trim();
    if (replacement === undefined) return null;
    const resolved = substituteVars(replacement, lookup, depth + 1);
    if (resolved === null) return null;
    out += resolved;
    i = j + 1;
  }
}

// ── Analysis ────────────────────────────────────────────────────────────────

type StyleRuleLike = CSSRule & { selectorText: string; style: CSSStyleDeclaration; cssRules?: CSSRuleList };
type GroupingRuleLike = CSSRule & { cssRules: CSSRuleList; media?: MediaList };

// Each entry reads the first property that has a value (a shorthand written with var() leaves
// its longhands empty in the CSSOM).
const RULE_PROPS: Array<[RuleGroup, ...string[]]> = [
  ["text", "color"],
  ["text", "-webkit-text-fill-color"],
  ["background", "background-color", "background"],
  ["background", "background-image"],
  ["border", "border-color", "border", "border-bottom-color", "border-bottom", "border-top-color", "border-left-color"],
  ["border", "outline-color"],
  ["other", "fill"],
  ["other", "stroke"],
];

const PSEUDO_ELEMENTS = /::?(before|after|placeholder|selection|marker|first-line|first-letter|backdrop|file-selector-button|-webkit-[\w-]+|-moz-[\w-]+)\b/gi;
const STATES = /:(hover|focus|focus-visible|focus-within|active|visited|target|checked|disabled|enabled|placeholder-shown|autofill|-webkit-autofill)\b/gi;
const DARK_THEME = /(^|[\s.#:[(])(dark|dark-mode|dark-theme|theme-dark)\b|data-(theme|mode|color-scheme|bs-theme)=["']?dark/i;

function analyzeFrame(frame: HTMLIFrameElement, raw: RawSiteColors, read: (value: string) => Rgba | null) {
  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win || !doc.body) throw new SiteColorError("The page couldn't be rendered.");
  const style = (el: Element) => win.getComputedStyle(el);

  // Backgrounds ----------------------------------------------------------------
  const ownCache = new Map<Element, Rgba | null | "image">();
  const ownBackground = (el: Element): Rgba | null | "image" => {
    const cached = ownCache.get(el);
    if (cached !== undefined) return cached;
    const cs = style(el);
    let result: Rgba | null | "image" = null;
    const image = cs.backgroundImage;
    if (image && image !== "none") {
      if (image.includes("url(")) result = "image";
      else {
        for (const token of colorTokens(image)) {
          const c = read(token);
          if (c && c.a > 0.1) {
            result = { ...c, a: 1 };
            break;
          }
        }
      }
    }
    if (!result) {
      const c = read(cs.backgroundColor);
      result = c && c.a > 0.05 ? c : null;
    }
    ownCache.set(el, result);
    return result;
  };

  const root = ownBackground(doc.documentElement);
  const body = ownBackground(doc.body);
  const pickOpaque = (c: Rgba | null | "image") => (c && c !== "image" ? over(c, WHITE) : null);
  const pageBg = pickOpaque(body) ?? pickOpaque(root) ?? WHITE;
  raw.pageBackground = toHex(pageBg);

  const effCache = new Map<Element, { rgb: Rgb; image: boolean }>();
  const effectiveBackground = (start: Element | null): { rgb: Rgb; image: boolean } => {
    const layers: Rgba[] = [];
    let image = false;
    let el: Element | null = start;
    let base: Rgb = pageBg;
    const visited: Element[] = [];
    while (el && el !== doc.documentElement) {
      const cached = effCache.get(el);
      if (cached) {
        base = cached.rgb;
        image = cached.image;
        break;
      }
      visited.push(el);
      const own = ownBackground(el);
      if (own === "image") {
        image = true;
        break;
      }
      if (own) {
        layers.push(own);
        if (own.a >= 0.95) break;
      }
      el = el.parentElement;
    }
    let rgb = base;
    for (let k = layers.length - 1; k >= 0; k--) rgb = over(layers[k], rgb);
    const result = { rgb, image };
    if (visited.length) effCache.set(visited[0], result);
    return result;
  };

  const visibleCache = new Map<Element, boolean>();
  const isVisible = (el: Element) => {
    let seen = visibleCache.get(el);
    if (seen === undefined) {
      const check = (el as Element & { checkVisibility?: (o?: object) => boolean }).checkVisibility;
      const rect = el.getBoundingClientRect();
      seen = (check ? check.call(el, { visibilityProperty: true }) : el.getClientRects().length > 0) && rect.width * rect.height >= 4;
      visibleCache.set(el, seen);
    }
    return seen;
  };

  // How much of the page each background covers: sample a grid, screen by screen.
  const pageHeight = Math.min(doc.documentElement.scrollHeight, MAX_PAGE_HEIGHT);
  const viewHeight = win.innerHeight || FRAME_HEIGHT;
  let lastOffset = -1;
  for (let top = 0; top < pageHeight; top += viewHeight) {
    win.scrollTo({ top, left: 0, behavior: "instant" });
    const offset = win.scrollY;
    if (offset <= lastOffset) break;
    lastOffset = offset;
    for (let y = GRID / 2; y < viewHeight && offset + y < pageHeight; y += GRID) {
      if (offset + y < top) continue; // already sampled on the previous screen
      for (let x = GRID / 2; x < FRAME_WIDTH; x += GRID) {
        const el = doc.elementFromPoint(x, y);
        if (!el || MEDIA_TAGS.has(el.tagName) || el.closest("svg")) continue;
        const bg = effectiveBackground(el);
        if (!bg.image) add(raw.areas, toHex(bg.rgb));
      }
    }
  }
  win.scrollTo(0, 0);

  // Buttons ------------------------------------------------------------------
  // Real buttons and button classes, plus links styled as buttons (utility-CSS sites rarely
  // name them): a filled or outlined pill with padding, at button size.
  const buttons = new Map<string, ButtonStyle>();
  const buttonElements = new Set<Element>();
  const named = Array.from(doc.querySelectorAll(BUTTON_SELECTOR)).slice(0, 400);
  const namedSet = new Set(named);
  const links = Array.from(doc.querySelectorAll("a[href]")).filter((a) => !namedSet.has(a)).slice(0, 800);
  for (const el of [...named, ...links]) {
    const isNamed = namedSet.has(el);
    if (!isVisible(el)) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 24 || rect.height < 16 || rect.width > (isNamed ? 640 : 420) || rect.height > (isNamed ? 160 : 72)) continue;
    const cs = style(el);
    if (!isNamed && (parseFloat(cs.paddingLeft) < 8 || parseFloat(cs.paddingTop) < 3)) continue;
    const own = ownBackground(el);
    if (own === "image") continue;
    const behind = effectiveBackground(el.parentElement).rgb;
    const behindHex = toHex(behind);
    let bg = own ? over(own, behind) : null;
    let bgHex = bg && toHex(bg) !== behindHex ? toHex(bg) : null;
    const borderColor = parseFloat(cs.borderTopWidth) >= 1 && cs.borderTopStyle !== "none" ? read(cs.borderTopColor) : null;
    let borderHex = borderColor && borderColor.a > 0.2 ? toHex(over(borderColor, bg ?? behind)) : null;
    if (borderHex === behindHex) borderHex = null;
    if (!bgHex && !borderHex) continue; // a plain text or icon button
    if (!isNamed && !bgHex && !(parseFloat(cs.borderTopLeftRadius) > 0)) continue; // a bordered link, not a button
    const fg = read(cs.color);
    if (!fg) continue;
    let textHex = toHex(over(fg, bg ?? behind));
    // Label invisible on its surface: the fill comes from a variable or script we couldn't
    // read, and a colored border is almost always the same color as that fill.
    if (!bgHex && borderHex && getContrastRatio(textHex, behindHex) < 1.5) {
      bg = parseHex(borderHex);
      bgHex = borderHex;
      textHex = toHex(over(fg, bg!));
    }
    buttonElements.add(el);
    const border = borderHex && borderHex !== bgHex ? borderHex : null;
    const key = `${bgHex}|${textHex}|${border}`;
    const area = Math.min(rect.width * rect.height, 20_000);
    const found = buttons.get(key);
    if (found) {
      found.count++;
      found.area += area;
      continue;
    }
    const label = (el.tagName === "INPUT" ? (el as HTMLInputElement).value : el.textContent ?? "").replace(/\s+/g, " ").trim();
    buttons.set(key, {
      background: bgHex,
      text: textHex,
      border,
      surface: behindHex,
      radius: cs.borderTopLeftRadius || "0px",
      fontWeight: cs.fontWeight || "500",
      label: label.length > 26 ? `${label.slice(0, 24).trim()}…` : label,
      count: 1,
      area,
    });
  }
  raw.buttons = [...buttons.values()].sort((a, b) => b.area - a.area);
  const inButton = (el: Element) => {
    for (let node: Element | null = el, i = 0; node && i < 5; node = node.parentElement, i++) if (buttonElements.has(node)) return true;
    return false;
  };

  // Text ---------------------------------------------------------------------
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  let textNodes = 0;
  for (let node = walker.nextNode(); node && textNodes < MAX_TEXT_NODES; node = walker.nextNode()) {
    const text = node.nodeValue?.replace(/\s+/g, " ").trim();
    const el = node.parentElement;
    if (!text || !el || el.closest("svg, select, option, " + BUTTON_SELECTOR) || inButton(el) || !isVisible(el)) continue;
    textNodes++;
    const cs = style(el);
    const fg = read(cs.color);
    if (!fg || fg.a < 0.15) continue;
    const bg = effectiveBackground(el);
    const hex = toHex(over(fg, bg.rgb));
    const kind: TextKind = el.closest("h1, h2, h3, h4, h5, h6, [role='heading']") ? "heading" : el.closest("a[href]") ? "link" : "body";
    const size = parseFloat(cs.fontSize) || 16;
    const weight = Math.min(text.length, 400) * Math.min(9, (size / 16) ** 2);
    add(raw.text[kind], hex, weight);
    raw.stats.textChars += text.length;
    if (!bg.image) add((raw.textOn[hex] ??= {}), toHex(bg.rgb), weight);
  }

  // Borders and inline SVG ----------------------------------------------------
  const elements = Array.from(doc.body.querySelectorAll("*")).slice(0, MAX_ELEMENTS);
  for (const el of elements) {
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    const cs = style(el);
    for (const [width, lineStyle, color] of [
      [cs.borderTopWidth, cs.borderTopStyle, cs.borderTopColor],
      [cs.borderBottomWidth, cs.borderBottomStyle, cs.borderBottomColor],
    ]) {
      if (!(parseFloat(width) >= 1) || lineStyle === "none") continue;
      const c = read(color);
      if (c && c.a > 0.15 && isVisible(el)) add(raw.borders, toHex(over(c, effectiveBackground(el).rgb)));
    }
  }
  const shapes = Array.from(doc.body.querySelectorAll("svg path, svg circle, svg rect, svg polygon, svg ellipse, svg line, svg polyline, svg text")).slice(0, 1500);
  for (const shape of shapes) {
    const svg = shape.closest("svg");
    if (!svg || !isVisible(svg)) continue;
    const cs = style(shape);
    const behind = effectiveBackground(svg).rgb;
    for (const value of [cs.fill, cs.stroke]) {
      const c = read(value);
      if (c && c.a > 0.2) add(raw.graphics, toHex(over(c, behind)));
    }
  }

  // Stylesheets ----------------------------------------------------------------
  const rootStyle = style(doc.documentElement);
  const bodyStyle = style(doc.body);
  const anyDefinition = new Map<string, string>();
  const styleRules: Array<{ rule: StyleRuleLike; skip: boolean }> = [];

  const collect = (rules: CSSRuleList, skip: boolean) => {
    for (const rule of Array.from(rules)) {
      if (styleRules.length >= MAX_RULES) return;
      const r = rule as CSSRule & Partial<StyleRuleLike & GroupingRuleLike> & { keyText?: string; findRule?: unknown };
      if (r.findRule !== undefined || r.keyText !== undefined) continue; // @keyframes
      if (typeof r.selectorText === "string" && r.style) {
        styleRules.push({ rule: r as StyleRuleLike, skip });
        if (!skip && !DARK_THEME.test(r.selectorText)) {
          for (let i = 0; i < r.style.length; i++) {
            const prop = r.style[i];
            if (prop.startsWith("--") && !anyDefinition.has(prop)) anyDefinition.set(prop, r.style.getPropertyValue(prop).trim());
          }
        }
        if (r.cssRules?.length) collect(r.cssRules, skip);
      } else if (r.cssRules) {
        collect(r.cssRules, skip || !mediaApplies(r.media?.mediaText));
      }
    }
  };
  const mediaApplies = (media: string | undefined) => {
    if (!media || media === "all") return true;
    try {
      return win.matchMedia(media).matches;
    } catch {
      return true;
    }
  };
  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      collect(sheet.cssRules, !mediaApplies(sheet.media?.mediaText));
    } catch {
      // unreadable sheet
    }
  }
  raw.stats.rules = styleRules.length;

  const rootLookup = (name: string) =>
    rootStyle.getPropertyValue(name).trim() || bodyStyle.getPropertyValue(name).trim() || anyDefinition.get(name) || undefined;

  const matchCache = new Map<string, boolean>();
  const matches = (selector: string) => {
    let hit = matchCache.get(selector);
    if (hit === undefined) {
      const cleaned = selector.replace(PSEUDO_ELEMENTS, "").replace(STATES, "").trim();
      try {
        hit = cleaned ? doc.querySelector(cleaned) !== null : false;
      } catch {
        hit = false;
      }
      matchCache.set(selector, hit);
    }
    return hit;
  };

  for (const { rule, skip } of styleRules) {
    if (skip) continue;
    const decls: Array<[RuleGroup, string]> = [];
    for (const [group, ...props] of RULE_PROPS) {
      for (const prop of props) {
        const value = rule.style.getPropertyValue(prop);
        if (value) {
          decls.push([group, value]);
          break;
        }
      }
    }
    if (!decls.length) continue;

    const used = matches(rule.selectorText);
    if (!used && DARK_THEME.test(rule.selectorText)) continue;
    const local = (name: string) => rule.style.getPropertyValue(name).trim() || rootLookup(name);
    const target = used ? raw.rulesUsed : raw.rulesUnused;
    const buttonish = /(\b|_)(btn|button|cta)(\b|_)|\[type=["']?(submit|button)/i.test(rule.selectorText);

    for (const [group, value] of decls) {
      const resolved = substituteVars(value, local);
      if (!resolved) continue;
      for (const token of colorTokens(resolved)) {
        const c = read(token);
        if (!c || c.a < 0.15) continue;
        const hex = toHex(over(c, pageBg));
        add(target[group], hex);
        if (buttonish && group === "background") add(raw.ruleButtons, hex);
      }
    }
  }

  // Custom properties named like brand roles (--primary, --color-accent, --brand...).
  const variables: RawSiteColors["variables"] = [];
  for (const [name] of anyDefinition) {
    const key = name.slice(2).toLowerCase();
    // Long names are component tokens (--brand-control-radio-dot-checked); base colors have short ones.
    const parts = name.slice(2).replace(/([a-z\d])([A-Z])/g, "$1-$2").split(/[-_]+/).filter(Boolean).length;
    if (!SEMANTIC_VAR.test(key) || NOT_A_BASE_SHADE.test(key) || COMPONENT_VAR.test(key) || parts > 4 || variables.length >= 40) continue;
    const value = substituteVars(rootLookup(name) ?? "", rootLookup)?.trim();
    if (!value) continue;
    // shadcn/ui-style channels ("222 47% 11%") are used as hsl(var(--primary)).
    const c = read(value) ?? (/^[\d.\s%,/-]+$/.test(value) ? read(`hsl(${value})`) : null);
    if (c && c.a > 0.5) variables.push({ name, hex: toHex(over(c, pageBg)) });
  }
  raw.variables = variables;
}

// ── Entry point ─────────────────────────────────────────────────────────────

export async function extractSiteColors(
  url: URL,
  { signal, onStage }: { signal: AbortSignal; onStage?: (stage: ExtractStage) => void },
): Promise<RawSiteColors> {
  onStage?.("page");
  let page = await fetchSource(url.href, "html", signal);
  let doc = new DOMParser().parseFromString(page.text, "text/html");
  const refresh = doc.querySelector('meta[http-equiv="refresh" i]')?.getAttribute("content");
  const refreshTo = refresh && /url\s*=\s*['"]?([^'";]+)/i.exec(refresh)?.[1];
  if (refreshTo && (doc.body?.textContent ?? "").trim().length < 500) {
    try {
      const next = new URL(refreshTo, page.finalUrl);
      page = await fetchSource(next.href, "html", signal);
      doc = new DOMParser().parseFromString(page.text, "text/html");
    } catch (error) {
      if (signal.aborted) throw error;
    }
  }
  if (isChallengePage(page.text, doc)) {
    throw new SiteColorError("This site blocks automated visits (bot protection), so its colors can't be read.");
  }

  const read = createColorReader();
  const themeMeta = doc.querySelector('meta[name="theme-color" i]:not([media*="dark" i])')?.getAttribute("content");
  const theme = themeMeta ? read(themeMeta) : null;

  const raw: RawSiteColors = {
    url: page.finalUrl,
    title: (doc.querySelector('meta[property="og:site_name"]')?.getAttribute("content") || doc.title || new URL(page.finalUrl).hostname).trim().slice(0, 120),
    themeColor: theme && theme.a > 0.5 ? toHex(over(theme, WHITE)) : null,
    pageBackground: "#FFFFFF",
    areas: {},
    text: { body: {}, heading: {}, link: {} },
    textOn: {},
    buttons: [],
    borders: {},
    graphics: {},
    rulesUsed: emptyGroups(),
    rulesUnused: emptyGroups(),
    ruleButtons: {},
    variables: [],
    stats: { stylesheets: 0, stylesheetsFailed: 0, rules: 0, textChars: 0, scriptShell: false },
  };

  onStage?.("styles");
  const { sheets, loaded, failed } = await loadStylesheets(findStylesheets(doc, page.finalUrl), signal);
  raw.stats.stylesheets = loaded;
  raw.stats.stylesheetsFailed = failed;

  onStage?.("render");
  await pause();
  const frame = await mountFrame(buildFrameMarkup(doc, sheets), signal);
  try {
    onStage?.("analyze");
    await pause();
    analyzeFrame(frame, raw, read);
  } finally {
    frame.remove();
  }
  raw.stats.scriptShell = raw.stats.textChars < 200;
  return raw;
}
