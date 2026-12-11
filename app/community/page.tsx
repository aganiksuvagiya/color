import type { Metadata } from "next";

import { CommunityGallery } from "@/components/community-gallery";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Community Color Palettes Shared by Designers",
  alternates: { canonical: "/community" },
  // The gallery loads in the browser from /api/ (blocked for crawlers), so Google sees an almost
  // empty page. Kept out of the index; links on it are still followed (2026-12-09).
  robots: { index: false, follow: true },
  description: "Browse color palettes shared by the HueFlow community — real palettes made by real users, ready to copy or remix in the generator.",
};

export default function CommunityPage() {
  return <CommunityGallery />;
}
