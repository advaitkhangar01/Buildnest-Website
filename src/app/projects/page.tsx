"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { getAllProjects } from "@/data/projectsData";

const CATEGORIES = [
  { label: "All Projects", value: "all" },
  { label: "Bungalows & Villas", value: "bungalow" },
  { label: "Family Homes", value: "residential" },
  { label: "Mixed-Use & Commercial", value: "commercial" },
  { label: "Home Interiors", value: "interiors" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allProjects = getAllProjects();

  const filteredProjects = allProjects.filter((proj) => {
    const matchesCategory = activeCategory === "all" || proj.categoryTag === activeCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-28 pb-20">
        
        <section className="relative py-12 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading & Narrative */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-accent font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Portfolio Showcase // 03
                </div>

                <h1 className="section-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white">
                  Our Completed Homes <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                    & Luxury Residences in Nagpur.
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-bg-luxury font-medium max-w-2xl leading-relaxed">
                  Explore our completed family homes, custom bungalows, luxury villas, and custom home interior projects built across Nagpur.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-mono text-bg-luxury font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Family Homes
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Luxury Bungalows
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Complete Construction
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Home Interiors
                  </span>
                </div>
              </div>

              {/* Right Column: Featured Showcase Floating Card */}
              <div className="lg:col-span-5">
                <div className="relative group p-4 bg-white/10 border border-white/20 backdrop-blur-xl rounded-none shadow-2xl">
                  <AdaptiveImage
                    src="/images/projects/ramdaspeth/property_image.webp"
                    alt="Featured Architecture - Buildnest"
                    priority
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="bg-black/40"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                    
                    <div className="absolute top-3 left-3 px-3.5 py-1 bg-accent text-white text-xs font-bold tracking-widest uppercase backdrop-blur-md">
                      Featured Spotlight
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-xs font-mono tracking-widest text-accent uppercase block font-bold">Luxury Residence</span>
                      <h3 className="text-xl font-bold text-white">Ramdaspeth Luxury Residence</h3>
                      <p className="text-sm text-white font-mono mt-0.5 font-medium">Nagpur Ramdaspeth • 7,800 sq ft</p>
                    </div>
                  </AdaptiveImage>

                  <div className="mt-3 p-3 flex items-center justify-between bg-white/10 border border-white/15 text-sm">
                    <span className="text-bg-luxury font-mono text-xs font-bold">Explore Completed Works</span>
                    <Link
                      href="/projects/ramdaspeth"
                      className="text-accent font-bold uppercase tracking-wider hover:text-white transition-colors flex items-center gap-1"
                    >
                      View Case Study →
                    </Link>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/20">
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-accent font-mono">50+</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Completed Projects
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-white font-mono">100%</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  On-Time Delivery
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-primary font-mono">12+</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Design Awards
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-white font-mono">15+ Yrs</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Engineering Mastery
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Filter Controls & Search */}
        <section className="py-6 border-b border-border-luxury/60 bg-bg-luxury/95 sticky top-[88px] z-30 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-5 py-2.5 text-xs font-bold tracking-[0.1em] uppercase transition-all duration-300 rounded-none border ${
                    activeCategory === cat.value
                      ? "bg-text-luxury text-bg-luxury border-text-luxury shadow-md"
                      : "bg-white text-text-luxury border-border-luxury hover:border-text-luxury"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-border-luxury px-4 py-2.5 text-sm font-semibold text-text-luxury focus:outline-none focus:border-accent transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-text-luxury font-bold hover:text-accent"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            {filteredProjects.length > 0 ? (
              <div className="columns-1 md:columns-2 lg:columns-3 gap-8 sm:gap-10 space-y-8 sm:space-y-10">
                {filteredProjects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid">
                    <div className="group flex flex-col bg-white border border-border-luxury rounded-2xl overflow-hidden shadow-3d-sm hover:shadow-3d-md transition-shadow duration-200">
                      <Link href={`/projects/${proj.slug}`} className="relative block overflow-hidden bg-bg-luxury">
                        <AdaptiveImage
                          src={proj.heroImage}
                          alt={proj.title}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        >
                          <div className="absolute top-4 left-4 bg-text-luxury text-bg-luxury px-3.5 py-1 text-xs font-bold tracking-widest uppercase rounded-md">
                            {proj.category}
                          </div>
                        </AdaptiveImage>
                      </Link>

                      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold text-accent font-mono tracking-wider mb-2">
                            <span>{proj.location}</span>
                            <span>{proj.year}</span>
                          </div>
                          <Link href={`/projects/${proj.slug}`}>
                            <h3 className="text-2xl font-extrabold text-text-luxury group-hover:text-accent transition-colors line-clamp-1">
                              {proj.title}
                            </h3>
                          </Link>
                          <p className="mt-3 text-sm font-medium text-text-luxury/90 leading-relaxed line-clamp-2">
                            {proj.subtitle}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border-luxury flex items-center justify-between">
                          <span className="text-xs font-bold font-mono text-text-luxury">{proj.area}</span>
                          <Link
                            href={`/projects/${proj.slug}`}
                            className="text-xs font-extrabold tracking-widest text-accent uppercase flex items-center gap-2"
                          >
                            View Case Study
                            <span className="text-sm">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center border border-dashed border-border-luxury">
                <p className="text-xl text-text-luxury font-bold">No projects match your search query.</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 px-6 py-2.5 bg-text-luxury text-bg-luxury text-xs uppercase tracking-widest font-bold hover:bg-accent transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-12 bg-text-luxury text-bg-luxury relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 text-center relative z-10">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight font-heading text-white">
              Have a Landmark Vision in Mind?
            </h2>
            <p className="mt-4 text-bg-luxury max-w-xl mx-auto text-base sm:text-lg font-medium">
              Let Buildnest engineer your next luxury residence or custom bungalow in Nagpur with precision & craftsmanship.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-text-luxury transition-all duration-300"
              >
                Schedule Private Consultation
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
