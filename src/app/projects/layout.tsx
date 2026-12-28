import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Completed Homes, Villas & Residential Projects in Nagpur | Buildnest",
  description:
    "Explore Buildnest's portfolio of custom family homes, luxury bungalows, villas, and mixed-use elevations designed and constructed across Nagpur.",
  path: "/projects",
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
