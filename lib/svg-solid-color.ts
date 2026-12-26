// Turns a whole SVG into one color, for "make this icon white" and the like. Unlike the per-color
// swap, this also catches colors that aren't written as HEX (black, currentColor, rgb(...)) and
// shapes with no color set at all, which SVG draws black by default.

const COLOR_PROPS = "fill|stroke|stop-color|color|flood-color|lighting-color";

// Values that aren't a paint color and must stay as they are.
function keepsValue(value: string): boolean {
  const v = value.trim().toLowerCase();
  return v === "" || v === "none" || v === "transparent" || v === "inherit" || v.startsWith("url(");
}

export function toSolidColor(svg: string, color: string): string {
  let result = svg;

  // Presentation attributes: fill="#E8531F", stroke='currentColor', stop-color="red".
  result = result.replace(
    new RegExp(`(\\s(?:${COLOR_PROPS})\\s*=\\s*)(["'])(.*?)\\2`, "gi"),
    (match, prefix: string, quote: string, value: string) => (keepsValue(value) ? match : `${prefix}${quote}${color}${quote}`),
  );

  // CSS, in style="" attributes and <style> blocks: fill: #E8531F; stroke:black
  result = result.replace(
    new RegExp(`(?<![-\\w])((?:${COLOR_PROPS})\\s*:\\s*)([^;}"'<>]+)`, "gi"),
    (match, prefix: string, value: string) => {
      if (keepsValue(value)) return match;
      const important = /!important\s*$/i.test(value) ? " !important" : "";
      return `${prefix}${color}${important}`;
    },
  );

  // Shapes with no fill of their own inherit from the root, so give the root one if it has none.
  result = result.replace(/<svg\b([^>]*?)(\/?)>/i, (match, attrs: string, selfClose: string) =>
    /\sfill\s*=/i.test(attrs) ? match : `<svg${attrs} fill="${color}"${selfClose}>`,
  );

  return result;
}
