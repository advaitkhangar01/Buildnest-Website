import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import FounderStorySection from "@/components/about/FounderStorySection";
import StudioCultureSection from "@/components/about/StudioCultureSection";
import GuaranteesComparisonSection from "@/components/about/GuaranteesComparisonSection";
import JourneyTimelineSection from "@/components/about/JourneyTimelineSection";
import TeamAndStandardsSection from "@/components/about/TeamAndStandardsSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Buildnest | Architects, Engineers & Home Builders in Nagpur",
  description:
    "Founded by Architect Rohan Shahoo in 2012, Buildnest delivers Vastu-aligned house architecture, fixed-price turnkey construction, and custom interiors across Nagpur.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px]">
        <AboutHero />
        <FounderStorySection />
        <StudioCultureSection />
        <GuaranteesComparisonSection />
        <JourneyTimelineSection />
        <TeamAndStandardsSection />
      </main>
      <Footer />
    </>
  );
}
