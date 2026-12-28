import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import WhyBuildnest from "@/components/WhyBuildnest";
import QualityPromise from "@/components/QualityPromise";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import { getPublishedBlogSummaries } from "@/data/blogData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Buildnest | House Architecture, Home Interiors & Residential Construction in Nagpur",
  description:
    "Buildnest offers house architecture, bungalow design, home interior design, and residential construction solutions in Nagpur. 100% fixed budget and guaranteed possession date.",
  path: "/",
});

export const revalidate = 3600;
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Premium Navigation Header */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-grow">
        {/* Fullscreen Hero */}
        <Hero />

        {/* 01 / Brand Introduction */}
        <BrandIntro />

        {/* 02 / Services */}
        <Services />

        {/* 03 / Featured Projects */}
        <Projects />

        {/* 04 / GSAP Scroll horizontal drawing Process timeline */}
        <Process />

        {/* 05 / Why Buildnest */}
        <div className="cv-auto">
          <WhyBuildnest />
        </div>

        {/* 06 / Quality Promise */}
        <div className="cv-auto">
          <QualityPromise />
        </div>

        {/* 07 / Testimonials quote slider */}
        <div className="cv-auto">
          <Testimonials />
        </div>

        {/* 08 / Editorial & Journal Insights */}
        <div className="cv-auto">
          <BlogSection posts={getPublishedBlogSummaries().slice(0, 4)} />
        </div>

        {/* 09 / Dark luxury contact CTA block */}
        <div className="cv-auto">
          <CTA />
        </div>
      </main>

      {/* 12-Column Footer */}
      <Footer />
    </>
  );
}
