import Link from "next/link";
import AdaptiveImage from "@/components/AdaptiveImage";

const HERO_SHOWCASE_CARDS = [
  {
    index: "01",
    discipline: "Architecture & Vastu",
    location: "Dhaba, Nagpur",
    image: "/images/projects/govt-press-society-dhaba/elevation-v2.webp",
    alt: "Contemporary duplex elevation designed by Buildnest in Dhaba, Nagpur",
    href: "#service-architecture",
  },
  {
    index: "02",
    discipline: "Turnkey Construction",
    location: "Ramdaspeth · 7,800 sq ft",
    image: "/images/projects/ramdaspeth/property_image.webp",
    alt: "7,800 sq ft luxury residence constructed by Buildnest in Ramdaspeth, Nagpur",
    href: "#service-construction",
  },
  {
    index: "03",
    discipline: "Custom Interiors",
    location: "Dharampeth, Nagpur",
    image: "/images/projects/dharampeth/drawing_room1.webp",
    alt: "Bespoke drawing room interior and woodwork in Dharampeth, Nagpur",
    href: "#service-interiors",
  },
  {
    index: "06",
    discipline: "Site Supervision",
    location: "50+ Quality Audits",
    image: "/images/projects/office-site/img_3630.webp",
    alt: "On-site civil engineering and quality supervision in Nagpur",
    href: "#service-supervision",
  },
];

const HERO_METRICS = [
  { value: "100%", label: "Fixed-Price BOQ" },
  { value: "10-Yr", label: "Structural Warranty" },
  { value: "50+", label: "Site Quality Checks" },
];

export default function ServicesHero() {
  return (
    <section className="relative bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
      {/* Architectural Blueprint Grid + Subtle Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-[0.07]" />
        <div className="absolute -top-40 right-0 w-[560px] h-[560px] bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] bg-accent/15 rounded-full blur-3xl" />
      </div>

      <div className="container-shell py-7 sm:py-8 lg:py-9 xl:py-10 relative z-10">
        {/* Top Asymmetric Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          {/* Left: Headline & Primary Actions */}
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span>21.14° N, 79.08° E {"//"} Nagpur Design &amp; Build</span>
            </div>

            <h1 className="section-heading text-[clamp(1.8rem,3.2vw,3.15rem)] font-extrabold tracking-tight leading-[1.04] text-white">
              Complete Home Building. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                Designed &amp; Built Under One Roof.
              </span>
            </h1>

            <p className="text-[13px] sm:text-[15px] text-bg-luxury/80 font-medium max-w-2xl leading-snug sm:leading-relaxed">
              From Vastu-aligned 2D/3D architecture and NMC approvals to A-grade civil construction and custom woodwork—every stage delivered on a fixed budget and written timeline.
            </p>

            <div className="pt-0.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-lg bg-accent text-white font-bold text-[11px] uppercase tracking-widest hover:bg-white hover:text-text-luxury transition-colors duration-200"
              >
                Book Free Site Consultation
              </Link>
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-lg border border-white/25 text-white font-bold text-[11px] uppercase tracking-widest hover:border-accent hover:text-accent transition-colors duration-200"
              >
                View Completed Homes →
              </Link>
            </div>
          </div>

          {/* Right: Architectural Proof Metrics */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/[0.05] backdrop-blur-sm p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
                  The Buildnest Standard
                </span>
                <span className="text-[10px] font-mono text-accent font-bold">
                  6 Core Disciplines
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-0.5">
                    <span className="block text-lg sm:text-xl lg:text-[23px] font-extrabold font-heading text-white">
                      {metric.value}
                    </span>
                    <span className="block text-[10px] sm:text-[11px] font-medium text-bg-luxury/75 leading-snug">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Real Project Visual Strip */}
        <div className="mt-5 lg:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {HERO_SHOWCASE_CARDS.map((card) => (
            <a
              key={card.index}
              href={card.href}
              className="group relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-xl"
            >
              <div className="relative h-[144px] sm:h-[166px] lg:h-[clamp(155px,21vh,188px)] w-full">
                <AdaptiveImage
                  src={card.image}
                  alt={card.alt}
                  priority
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/15 text-[9px] font-mono font-bold text-accent tracking-widest">
                  {card.index}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs sm:text-sm font-bold text-white leading-snug group-hover:text-accent transition-colors">
                    {card.discipline}
                  </p>
                  <span className="block text-[10px] font-mono text-white/75 mt-0.5 truncate">
                    {card.location}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
