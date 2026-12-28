import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Buildnest | Architectural & Construction Consultation in Nagpur",
  description:
    "Schedule a consultation with Buildnest in Manish Nagar, Nagpur for custom home architecture, interior design, and fixed-budget residential construction.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
