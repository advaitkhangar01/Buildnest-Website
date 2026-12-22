"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { BLOG_CATEGORIES, BlogPostSummary } from "@/data/blogConstants";

interface BlogListClientProps {
  posts: BlogPostSummary[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "all" || post.categoryTag === activeCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const handleCategoryChange = (value: string) => {
    setActiveCategory(value);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] pb-16 sm:pb-20">
        <section className="relative py-10 lg:py-14 bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="container-shell relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-accent font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Editorial Journal // Buildnest
                </div>

                <h1 className="section-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white">
                  House Building <br />
                  <span className="text-accent">Tips &amp; Guides.</span>
                </h1>

                <p className="text-lg sm:text-xl text-bg-luxury/90 font-normal max-w-2xl leading-relaxed">
                  Practical guides on summer cooling in Nagpur, fixed-cost house building, Vastu plans, and durable home interiors.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-mono text-bg-luxury font-semibold">
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Passive Cooling
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Exposed Concrete
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> Fixed BOQ
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-accent">◆</span> BIM 3D Specs
                  </span>
                </div>
              </div>

              {featuredPost && (
                <div className="lg:col-span-5">
                  <div className="relative group p-4 bg-white/10 border border-white/20 shadow-lg">
                    <AdaptiveImage
                      src={featuredPost.heroImage}
                      alt={featuredPost.title}
                      priority
                      sizes="(max-width: 1024px) 100vw, 35vw"
                      className="bg-black/40"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                      <div className="absolute top-3 left-3 px-3.5 py-1 bg-accent text-white text-xs font-bold tracking-widest uppercase">
                        Spotlight Feature
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="text-xs font-mono tracking-widest text-accent uppercase block font-bold">
                          {featuredPost.category}
                        </span>
                        <h2 className="text-xl font-bold text-white line-clamp-2">{featuredPost.title}</h2>
                        <p className="text-xs text-white/80 font-mono mt-1">
                          {featuredPost.readTime} • {featuredPost.publishDate}
                        </p>
                      </div>
                    </AdaptiveImage>

                    <div className="mt-3 p-3 flex items-center justify-between bg-white/10 border border-white/15 text-sm">
                      <span className="text-bg-luxury font-mono text-xs font-bold">Read Editorial Essay</span>
                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="text-accent font-bold uppercase tracking-wider hover:text-white transition-colors flex items-center gap-1"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/20">
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-accent font-mono">{posts.length}</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Published Guides
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-white font-mono">15+ Yrs</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Field Case Studies
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-primary font-mono">Bioclimatic</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  Design Focus
                </span>
              </div>
              <div className="p-4 bg-white/10 border border-white/10">
                <span className="block text-3xl sm:text-5xl font-extrabold text-white font-mono">Every 5 Days</span>
                <span className="text-xs uppercase tracking-widest text-bg-luxury font-bold mt-1 block">
                  New Publications
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-4 border-b border-border-luxury/60 bg-bg-luxury sticky top-[76px] sm:top-[84px] z-30">
          <div className="container-shell flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors border whitespace-nowrap cursor-pointer ${
                    activeCategory === cat.value
                      ? "bg-text-luxury text-bg-luxury border-text-luxury"
                      : "bg-white text-text-luxury border-border-luxury hover:border-text-luxury"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search articles, keywords, tags..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                }}
                className="w-full bg-white border border-border-luxury px-4 py-2.5 text-sm font-medium text-text-luxury focus:outline-none focus:border-accent transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-text-luxury font-bold hover:text-accent cursor-pointer"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="section-shell-compact">
          <div className="container-shell">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {filteredPosts.map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col bg-white border border-border-luxury rounded-2xl overflow-hidden shadow-3d-sm hover:shadow-3d-md transition-shadow duration-200 h-full"
                    >
                      <Link href={`/blog/${post.slug}`} className="relative block w-full aspect-[16/10] overflow-hidden bg-bg-luxury shrink-0">
                        <Image
                          src={post.heroImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-3.5 left-3.5 bg-text-luxury text-bg-luxury px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-md z-10">
                          {post.category}
                        </div>

                        <div className="absolute bottom-3.5 right-3.5 bg-black/75 text-white px-2.5 py-0.5 text-[10px] font-mono tracking-wider rounded z-10">
                          {post.readTime}
                        </div>
                      </Link>

                      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-3 text-xs font-bold text-accent font-mono tracking-wider">
                            <span>{post.publishDate}</span>
                            <span>•</span>
                            <span className="truncate">{post.tags[0]}</span>
                          </div>

                          <Link href={`/blog/${post.slug}`}>
                            <h3 className="text-xl font-extrabold text-text-luxury group-hover:text-accent transition-colors leading-snug">
                              {post.title}
                            </h3>
                          </Link>

                          <p className="text-sm font-normal text-muted-luxury leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border-luxury flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-accent/40 bg-bg-luxury">
                              <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                fill
                                sizes="32px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-text-luxury">{post.author.name}</span>
                              <span className="text-[10px] font-mono text-muted-luxury">{post.author.role}</span>
                            </div>
                          </div>

                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-xs font-extrabold tracking-widest text-accent uppercase flex items-center gap-2"
                          >
                            Read Essay
                            <span className="text-sm">→</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            ) : (
              <div className="py-16 text-center border border-dashed border-border-luxury">
                <p className="text-xl text-text-luxury font-bold">No blog posts match your criteria.</p>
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

        <section className="py-14 bg-text-luxury text-bg-luxury">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight font-heading text-white">
              Want to Discuss an Architectural Idea?
            </h2>
            <p className="mt-4 text-bg-luxury/85 max-w-xl mx-auto text-base sm:text-lg font-normal">
              Connect directly with our principal architects and engineering team for private project consultations.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-text-luxury transition-colors"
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
