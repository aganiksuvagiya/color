import type { Metadata } from "next";

import { buildHubMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildHubMetadata("/guides");
export const revalidate = false;

export default function GuidesPage() {
  return renderHub("/guides");
}
