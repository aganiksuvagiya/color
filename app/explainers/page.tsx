import type { Metadata } from "next";

import { buildHubMetadata, renderHub } from "@/lib/seo/page-utils";

export const metadata: Metadata = buildHubMetadata("/explainers");
export const revalidate = false;

export default function ExplainersPage() {
  return renderHub("/explainers");
}
