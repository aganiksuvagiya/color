import { ProfilePage } from "@/components/profile-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Profile | HueFlow",
  description: "Browse your saved palettes, collections, and gradients.",
  robots: { index: false, follow: true },
  // Its own URL: without this it inherited the layout's homepage canonical, which contradicts noindex.
  alternates: { canonical: "/profile" },
};

export default function Page() {
  return <ProfilePage />;
}
