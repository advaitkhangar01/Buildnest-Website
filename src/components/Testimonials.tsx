"use client";

import { useState, useEffect, useCallback } from "react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  location: string;
  specs: string;
  initials: string;
  rating: number;
  tags: string[];
  highlight: string;
}

const testimonials: Testimonial[] = [
  {
    id: "deshmukh",
    quote:
      "Buildnest transformed our dream of a modern, brutalist villa into concrete reality. Their home construction process is highly structured, and their attention to micro-alignments is second to none.",
    author: "Mr. Ashish Deshmukh",
    role: "Managing Director",
    project: "Civil Lines Residence",
    location: "Nagpur",
    specs: "7,500 sq.ft • Custom Villa",
    initials: "AD",
    rating: 5,
    tags: ["Brutalist Architecture", "Monolithic Concrete", "Complete Construction"],
    highlight: "Zero structural delays • Custom millwork",
  },
  {
    id: "sahoo",
    quote:
      "Managing construction in Nagpur is typically a chaotic challenge. Buildnest handles everything—from municipal NIT liaisoning approvals to structural engineering and custom millwork.",
    author: "Dr. Sameer Sahoo",
    role: "Consultant Cardiologist",
    project: "Wardha Road Villa",
    location: "Nagpur",
    specs: "9,200 sq.ft • Private Estate",
    initials: "SS",
    rating: 5,
    tags: ["Liaisoning & Approvals", "Structural Engineering", "Smart Home Automation"],
    highlight: "Complete Peace of Mind • On-Budget Delivery",
  },
  {
    id: "sharma",
    quote:
      "Their design restraint is what defines their luxury. Instead of adding decoration, they created beauty using natural materials, direct lighting cuts, and vast, calm spaces.",
    author: "Mrs. Neha Sharma",
    role: "Art Curator & Gallery Director",
    project: "Ramdaspeth Penthouse",
    location: "Nagpur",
    specs: "4,800 sq.ft • Luxury Penthouse",
    initials: "NS",
    rating: 5,
    tags: ["Minimalist Interiors", "Natural Stone & Wood", "Indirect Lighting"],
    highlight: "Art Gallery Aesthetic • Custom Lighting",
  },
  {
    id: "agrawal",
    quote:
      "Working with Buildnest felt like partnering with an international design agency. They brought structural precision, complete financial transparency, and material authenticity to our home.",
    author: "Mr. Rajesh & Sunita Agrawal",
    role: "Founding Partner, Agrawal Steel",
    project: "Dharampeth Estate",
    location: "Nagpur",
    specs: "11,000 sq.ft • Multi-Gen Residence",
    initials: "RA",
    rating: 5,
    tags: ["Material Authenticity", "3D Building Modelling", "Custom Landscape"],
    highlight: "Architectural Glass • Structural Steelwork",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(() => {
      nextTestimonial();
    }, 7000);
    return () => clearInterval(timer);
  }, [isAutoplay, nextTestimonial]);

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative section-shell bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="flex flex-col gap-2.5 max-w-[700px]">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-accent inline-block" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-accent uppercase font-mono">
                07 // Client Commissions
              </span>
            </div>
            <h2 className="section-heading text-[clamp(28px,3.6vw,48px)] text-text-luxury leading-[1.08] font-bold tracking-tight">
              Client Stories.
            </h2>
            <p className="text-[14.5px] sm:text-[16px] text-muted-luxury font-normal leading-relaxed">
              Perspectives from homeowners, doctors, and visionaries who experienced our end-to-end architectural execution.
            </p>
          </div>

          <div className="flex items-center gap-5 p-3.5 sm:p-4 rounded-2xl bg-white border border-border-luxury shadow-3d-sm shrink-0 self-start lg:self-auto">
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 text-amber-600 text-sm font-bold">
                <span>★ 4.98</span>
                <span className="text-[11px] font-medium text-muted-luxury uppercase tracking-wider ml-1">
                  / 5.0 Rating
                </span>
              </div>
              <span className="text-[12px] font-semibold text-text-luxury">
                100% On-Time Delivery
              </span>
            </div>
            <div className="w-[1px] h-8 bg-border-luxury" />
            <div className="flex flex-col">
              <span className="text-[15px] font-bold text-accent font-mono">100+</span>
              <span className="text-[11px] font-medium text-muted-luxury uppercase tracking-wider">
                Nagpur Commissions
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-luxury uppercase font-mono px-1">
              Select Client Story ({String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")})
            </span>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5">
              {testimonials.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`w-full text-left p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-colors duration-200 relative group cursor-pointer border ${
                      isActive
                        ? "bg-white border-accent shadow-3d-sm"
                        : "bg-white/60 border-border-luxury hover:bg-white"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-3 bottom-3 w-[3.5px] bg-accent rounded-r-full" />
                    )}

                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      <div
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs shrink-0 transition-colors duration-200 ${
                          isActive
                            ? "bg-accent text-white"
                            : "bg-bg-luxury border border-border-luxury text-text-luxury"
                        }`}
                      >
                        {item.initials}
                      </div>

                      <div className="flex flex-col overflow-hidden min-w-0 flex-1">
                        <span className="text-xs sm:text-sm font-bold truncate text-text-luxury">
                          {item.author}
                        </span>
                        <span className="text-[11px] sm:text-[12px] text-muted-luxury truncate font-medium">
                          {item.project} • <span className="text-accent">{item.location}</span>
                        </span>
                      </div>

                      <svg
                        className={`w-4 h-4 shrink-0 hidden sm:block ${
                          isActive ? "stroke-accent" : "stroke-text-luxury/40"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between mt-2 p-3 bg-white border border-border-luxury rounded-2xl">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous client story"
                  className="w-10 h-10 rounded-xl border border-border-luxury hover:border-accent flex items-center justify-center transition-colors bg-bg-luxury cursor-pointer"
                >
                  <svg className="w-4 h-4 stroke-text-luxury" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next client story"
                  className="w-10 h-10 rounded-xl border border-border-luxury hover:border-accent flex items-center justify-center transition-colors bg-bg-luxury cursor-pointer"
                >
                  <svg className="w-4 h-4 stroke-text-luxury" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsAutoplay(!isAutoplay)}
                className="flex items-center gap-2 px-3 py-2 text-[11px] font-mono font-bold text-accent uppercase cursor-pointer"
              >
                <span>{isAutoplay ? "Auto-Play On" : "Auto-Play Off"}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="p-5 sm:p-8 bg-white rounded-2xl sm:rounded-3xl border border-border-luxury shadow-3d-md relative">
              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-luxury/60">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-amber-500 text-sm" role="img" aria-label={`${current.rating} out of 5 stars`}>
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                      Verified Commission
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold tracking-wider text-muted-luxury uppercase font-mono px-3 py-1 rounded-full bg-bg-luxury border border-border-luxury">
                    {current.specs}
                  </div>
                </div>

                <blockquote className="text-text-luxury text-[clamp(17px,1.8vw,22px)] font-normal leading-[1.58] tracking-tight">
                  “{current.quote}”
                </blockquote>

                <div className="flex flex-wrap items-center gap-2">
                  {current.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium text-text-luxury/80 bg-bg-luxury border border-border-luxury px-3 py-1 rounded-lg"
                    >
                      # {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-border-luxury/60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shrink-0 font-heading">
                      {current.initials}
                    </div>

                    <div className="flex flex-col">
                      <cite className="not-italic text-[17px] font-bold text-text-luxury font-heading leading-snug">
                        {current.author}
                      </cite>
                      <span className="text-[13px] font-medium text-muted-luxury">
                        {current.role} •{" "}
                        <span className="text-accent font-semibold">{current.project}, {current.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-muted-luxury uppercase">
                      Key Outcome
                    </span>
                    <span className="text-[12px] font-semibold text-accent">
                      {current.highlight}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
