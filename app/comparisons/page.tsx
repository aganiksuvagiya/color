import type { Metadata } from "next";

import { buildHubMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildHubMetadata("/comparisons");
export const revalidate = false;

export default function ComparisonsPage() {
  return renderHub("/comparisons");
}
