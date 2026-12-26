import { SocialIcon } from "@/components/social-links";
import { siteConfig } from "@/lib/seo/site-config";

export type PaletteSheetFigureData = {
  /** Site path of the prerendered PNG, e.g. /color-palettes/pink/palettes.png. */
  src: string;
  alt: string;
  /** Palettes drawn in the image (at most six). */
  count: number;
  /** Palettes on the page; more than `count` when the image shows only the first six. */
  total: number;
  /** The page a Pin links back to. */
  pagePath: string;
  /** Pre-filled Pin description; people can edit it in Pinterest. */
  pinDescription: string;
  downloadName: string;
};

/** Pinterest caps Pin descriptions at 500 characters. */
function clipDescription(text: string, max = 500) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

// Pinterest's link for a custom Save button: it opens Pinterest's own "create Pin" page with
// the image, link and description filled in. No pinit.js, so the page loads no Pinterest script.
export function pinterestSaveHref({ pagePath, src, pinDescription }: Pick<PaletteSheetFigureData, "pagePath" | "src" | "pinDescription">) {
  const params = [
    ["url", `${siteConfig.domain}${pagePath}`],
    ["media", `${siteConfig.domain}${src}`],
    ["description", clipDescription(pinDescription)],
  ]
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");
  return `https://www.pinterest.com/pin/create/button/?${params}`;
}

/** The page's palette sheet: a thumbnail, Save to Pinterest and Download PNG. */
export function PaletteSheetFigure({ sheet, className = "" }: { sheet: PaletteSheetFigureData; className?: string }) {
  const heading =
    sheet.count === 1
      ? "This palette in one image"
      : sheet.total > sheet.count
        ? `${sheet.count} of these palettes in one image`
        : `All ${sheet.count} palettes in one image`;

  return (
    <figure className={`flex items-center gap-5 rounded-2xl p-4 ring-1 ring-black/[0.07] sm:gap-6 sm:p-5 ${className}`}>
      <a href={sheet.src} className="shrink-0">
        {/* A prerendered PNG; next/image would only resize it on the Worker. */}
        <img src={sheet.src} alt={sheet.alt} width={1000} height={1500} loading="lazy" decoding="async" className="h-auto w-24 rounded-lg ring-1 ring-black/[0.07] sm:w-32" />
      </a>
      <figcaption className="min-w-0">
        <p className="text-[15px] font-semibold">{heading}</p>
        <p className="mt-1 text-[14px] leading-6 text-[#1c1712]/60">Every swatch is labeled with its hex code, so you can save it, pin it or drop it into a mood board.</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={pinterestSaveHref(sheet)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#E60023] py-2 pl-3 pr-4 text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(28,23,18,0.12)] transition hover:bg-[#c8001e] hover:shadow-[0_6px_14px_rgba(230,0,35,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1712]"
          >
            <SocialIcon name="Pinterest" className="h-4 w-4" />
            Save to Pinterest
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={sheet.src} download={sheet.downloadName} className="text-[14px] font-semibold text-[#c2410c] underline-offset-4 hover:underline">
            Download PNG
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
