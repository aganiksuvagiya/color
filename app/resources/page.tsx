import type { Metadata } from "next";

import { buildHubMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildHubMetadata("/resources");
export const revalidate = false;

export default function ResourcesPage() {
  return renderHub("/resources");
}
