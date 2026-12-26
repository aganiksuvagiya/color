import type { Metadata } from "next";

import { siteConfig } from "@/lib/seo/site-config";

/**
 * Open Graph and X (Twitter) tags for a page that writes its own metadata instead of using
 * buildPageMetadata. Next.js does not merge these objects: a page's own `openGraph` replaces the
 * layout's, share image included, and a page without `twitter` keeps the layout's homepage title
 * and description. So the SEO audit of 2026-12-14 found tool pages with no share image and
 * homepage text on X, and /explore, /trends, /tools and /tools/playground shared as the homepage.
 * This sets both, with the site-wide share image.
 */
export function buildShareTags({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const imageUrl = `${siteConfig.domain}/opengraph-image`;

  return {
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}${path}`,
      siteName: siteConfig.name,
      type: "website",
      locale: siteConfig.locale,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${siteConfig.name} - ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
