import type { Metadata } from "next";

import { buildHubMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildHubMetadata("/faqs");
export const revalidate = false;

export default function FaqsPage() {
  return renderHub("/faqs");
}
