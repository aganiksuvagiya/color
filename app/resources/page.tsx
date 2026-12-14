import type { Metadata } from "next";

import { buildPageMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Resources",
  description: "Color tools, code charts, contrast guides and design token references for designers and developers, all on one page.",
  path: "/resources",
});
export const revalidate = false;

export default function ResourcesPage() {
  return renderHub("/resources");
}
