"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { getAllProjects, type ProjectData } from "@/data/projectsData";

const CATEGORIES: { label: string; value: "all" | ProjectData["categoryTag"] }[] = [
  { label: "All Projects", value: "all" },
  { label: "Family Homes", value: "residential" },
  { label: "Bungalows & Villas", value: "bungalow" },
  { label: "Mixed-Use & Commercial", value: "commercial" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectData["categoryTag"]>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allProjects = useMemo(() => getAllProjects(), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allProjects.length };
    for (const proj of allProjects) {
      counts[proj.categoryTag] = (counts[proj.categoryTag] ?? 0) + 1;
    }
    return counts;
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((proj) => {
      const matchesCategory = activeCategory === "all" || proj.categoryTag === activeCategory;
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q) ||
        proj.subtitle.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [allProjects, activeCategory, searchQuery]);

  const hasActiveFilters = activeCategory !== "all" || searchQuery.trim().length > 0;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px]">
        {/* Compact Editorial Header */}
        <section className="relative py-10 sm:py-14 border-b border-border-luxury/70 overflow-hidden">
          <div className="absolute inset-0 blueprint-grid pointer-events-none" />
          <div className="container-shell relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-accent inline-block" />
                  03 / Portfolio
                </span>
                <h1 className="section-heading text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-text-luxury">
                  Completed Homes &amp; Residences in Nagpur
                </h1>
                <p className="text-sm sm:text-base text-muted-luxury leading-relaxed">
                  Explore our family homes, custom bungalows, luxury villas, and mixed-use elevations engineered and built across Nagpur.
                </p>
              </div>

              {/* Compact Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border-luxury lg:pl-8 shrink-0">
                <div>
                  <span className="block text-2xl sm:text-3xl font-bold text-text-luxury font-heading">
                    50+
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-luxury">
                    Completed Homes
                  </span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-bold text-accent font-heading">
                    100%
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-luxury">
                    On-Time Handover
                  </span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-bold text-text-luxury font-heading">
                    15+ Yrs
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-luxury">
                    Engineering Craft
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Filter & Search Bar */}
        <section className="py-4 border-b border-border-luxury/70 bg-bg-luxury/95 sticky top-[76px] sm:top-[84px] z-30 backdrop-blur-md">
          <div className="container-shell flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.value] ?? 0;
                const isActive = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setActiveCategory(cat.value)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-[0.06em] uppercase whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                      isActive
                        ? "bg-text-luxury text-bg-luxury border-text-luxury shadow-sm"
                        : "bg-white text-text-luxury border-border-luxury hover:border-text-luxury/50"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-white/20 text-white" : "bg-bg-luxury text-muted-luxury"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Count */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-72">
                <svg
                  className="w-4 h-4 text-muted-luxury absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search by location or style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search projects"
                  className="w-full bg-white border border-border-luxury rounded-full pl-10 pr-9 py-2 text-sm font-medium text-text-luxury placeholder:text-muted-luxury/70 focus:outline-none focus:border-accent transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-luxury hover:text-accent font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <span className="hidden sm:inline-block text-xs font-semibold text-muted-luxury whitespace-nowrap">
                {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
              </span>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-10 sm:py-12">
          <div className="container-shell">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    href={`/projects/${proj.slug}`}
                    className="group flex flex-col h-full bg-white border border-border-luxury rounded-2xl overflow-hidden shadow-3d-sm hover:shadow-3d-md hover:border-accent/40 transition-all duration-300"
                  >
                    {/* Uncropped Adaptive Frame */}
                    <div className="relative w-full h-[260px] sm:h-[280px] bg-[#F5F2ED] border-b border-border-luxury/60 p-2 overflow-hidden">
                      <AdaptiveImage
                        src={proj.heroImage}
                        alt={proj.title}
                        mode="contain-bounded"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />

                      <span className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-sm text-text-luxury border border-border-luxury/80 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase rounded-full shadow-xs">
                        {proj.category}
                      </span>

                      {proj.galleryImages.length > 1 && (
                        <span className="absolute top-3.5 right-3.5 bg-text-luxury/85 backdrop-blur-sm text-white px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-full">
                          {proj.galleryImages.length} Photos
                        </span>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                          <span className="text-accent truncate">{proj.location}</span>
                          <span className="text-muted-luxury shrink-0">{proj.year}</span>
                        </div>

                        <h2 className="text-lg sm:text-xl font-bold font-heading text-text-luxury group-hover:text-accent transition-colors leading-snug line-clamp-1">
                          {proj.title}
                        </h2>

                        <p className="text-sm text-muted-luxury leading-relaxed line-clamp-2">
                          {proj.subtitle}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border-luxury/70 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-text-luxury">
                          {proj.area}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.14em] text-text-luxury group-hover:text-accent uppercase flex items-center gap-1.5 transition-colors">
                          View Case Study
                          <svg
                            className="w-3.5 h-3.5 stroke-current transition-transform duration-200 group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-16 px-6 text-center rounded-2xl bg-white border border-dashed border-border-luxury">
                <p className="text-lg font-bold text-text-luxury">
                  No projects match{searchQuery ? ` “${searchQuery}”` : " your selected filter"}.
                </p>
                <p className="mt-1.5 text-sm text-muted-luxury">
                  Try clearing your search or switching back to all project categories.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("all");
                      setSearchQuery("");
                    }}
                    className="mt-5 px-6 py-2.5 rounded-full bg-text-luxury text-bg-luxury text-xs uppercase tracking-[0.14em] font-bold hover:bg-accent transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Bottom Consultation CTA */}
        <section className="py-12 sm:py-16 bg-text-luxury text-bg-luxury relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
          <div className="container-shell text-center relative z-10 max-w-3xl">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              Start Your Project
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight font-heading text-white">
              Have a Landmark Home in Mind?
            </h2>
            <p className="mt-3 text-bg-luxury/85 text-sm sm:text-base leading-relaxed">
              Let Buildnest engineer your next residence or custom bungalow in Nagpur with transparent costing and precision craftsmanship.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-full bg-accent text-white font-bold text-xs uppercase tracking-[0.16em] hover:bg-white hover:text-text-luxury transition-all duration-300"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
