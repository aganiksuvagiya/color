import { siteConfig } from "@/lib/seo/site-config";

// "Embed this palette": a plain HTML snippet people paste into a blog or site (a WordPress
// "Custom HTML" block, for example). It has no script and loads nothing from hueflow.site:
// every style is inline, so it costs the Worker nothing however often it's viewed, and the
// host page's theme can't restyle it much. Its one link, "Open in HueFlow", is branded rather
// than keyword-rich (Google's link-spam policy covers keyword-rich widget links) and opens the
// palette in the generator, which is also the most useful thing for a reader to click.

const HEX = /^#?([0-9a-f]{6})$/i;

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c);
}

/** "#f4efe6" or "F4EFE6" -> "#F4EFE6"; anything else is dropped. */
function normalizeHex(hex: string) {
  const match = HEX.exec(hex.trim());
  return match ? `#${match[1].toUpperCase()}` : null;
}

/** The generator URL for a palette: opens it with its name and colors. */
export function paletteGeneratorUrl(name: string, colors: string[]) {
  const codes = colors.map(normalizeHex).filter((hex): hex is string => Boolean(hex)).map((hex) => hex.slice(1));
  return `${siteConfig.domain}/generator?label=${encodeURIComponent(name)}&c=${codes.join("-")}`;
}

export function buildPaletteEmbedHtml({ name, colors }: { name: string; colors: string[] }) {
  const hexes = colors.map(normalizeHex).filter((hex): hex is string => Boolean(hex));
  const title = escapeHtml(name.trim() || "Color palette");
  const href = escapeHtml(paletteGeneratorUrl(name.trim() || "Color palette", hexes));
  const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
  const sans = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

  const swatches = hexes
    .map((hex) => `    <div title="${hex}" style="flex:1 1 0;min-width:0;background:${hex};"></div>`)
    .join("\n");
  const codes = hexes
    .map(
      (hex) =>
        `    <span style="display:inline-flex;align-items:center;gap:6px;font:600 12px/1.4 ${mono};color:#1c1712;"><span style="width:12px;height:12px;border-radius:3px;background:${hex};box-shadow:inset 0 0 0 1px rgba(0,0,0,0.12);"></span>${hex}</span>`,
    )
    .join("\n");

  return `<!-- Color palette from HueFlow (https://hueflow.site), free to use -->
<div style="box-sizing:border-box;max-width:640px;margin:24px 0;padding:0;border:1px solid #e7e2da;border-radius:14px;overflow:hidden;background:#ffffff;font-family:${sans};text-align:left;">
  <div style="display:flex;height:96px;">
${swatches}
  </div>
  <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;padding:12px 14px 0;">
    <span style="font-size:15px;font-weight:600;line-height:1.4;color:#1c1712;">${title}</span>
    <a href="${href}" style="font-size:13px;font-weight:600;line-height:1.4;color:#c2410c;text-decoration:none;">Open in HueFlow &rarr;</a>
  </div>
  <div style="display:flex;flex-wrap:wrap;gap:6px 14px;padding:8px 14px 14px;">
${codes}
  </div>
</div>`;
}
