import Link from "next/link";
import { Compass, Home, ShieldCheck } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import { getHeroImages } from "@/lib/heroImages";

const heroStats = [
  {
    icon: Compass,
    value: "10+",
    label: "Years in Nagpur",
    description: "Residential architecture & civil mastery since 2012",
  },
  {
    icon: Home,
    value: "150+",
    label: "Homes Delivered",
    description: "Family residences, duplexes & luxury bungalows",
  },
  {
    icon: ShieldCheck,
    value: "10-Yr",
    label: "Structural Warranty",
    description: "Backed by 50+ stage-wise quality inspections",
  },
];

export default function Hero() {
  const line1 = "BUILD YOUR";
  const line2 = "DREAM HOME";
  const line3 = "ON TIME.";
  const heroImages = getHeroImages();

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#F4F2ED] text-[#111111] flex flex-col justify-between pt-[76px] sm:pt-[84px]"
    >
      {/* Main Architectural Split-Screen Composition */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container-shell py-6 sm:py-8 lg:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] items-center gap-7 sm:gap-9 lg:gap-10 xl:gap-14">
            {/* Left Column: Eyebrow -> Headline -> 3-Column Icon Stats -> CTAs */}
            <div className="text-left">
              {/* A. Eyebrow */}
              <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                <span className="w-6 sm:w-7 h-[1px] bg-[#B77A43] shrink-0" />
                <span className="text-[9.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#444444]">
                  Nagpur // Architectural Design &amp; Turnkey Build
                </span>
              </div>

              {/* B. Main Headline */}
              <h1 className="hero-heading text-[clamp(36px,4.8vw,78px)] leading-[0.94] text-[#111111] font-bold tracking-[-0.03em] sm:tracking-[-0.04em] uppercase mb-6 sm:mb-8">
                <span className="block py-0.5">{line1}</span>
                <span className="block py-0.5 text-[#B77A43]">{line2}</span>
                <span className="block py-0.5">{line3}</span>
              </h1>

              {/* C. Three-Column Icon-Based Statistics */}
              <div className="grid grid-cols-3 divide-x divide-[#B9B7B0]/65 mb-7 sm:mb-8 max-w-[560px]">
                {heroStats.map((stat, idx) => {
                  const IconComponent = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className={`flex flex-col items-center text-center ${
                        idx === 0
                          ? "pr-2 sm:pr-4"
                          : idx === 1
                            ? "px-2 sm:px-4"
                            : "pl-2 sm:pl-4"
                      }`}
                    >
                      <IconComponent
                        className="w-5 h-5 sm:w-6 sm:h-6 text-[#111111] mb-2"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div className="text-[18px] sm:text-[23px] font-bold font-heading text-[#111111] tracking-tight leading-none mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[10.5px] sm:text-[12px] font-semibold text-[#111111] leading-snug mb-1">
                        {stat.label}
                      </div>
                      <p className="text-[9.5px] sm:text-[11px] font-normal text-[#5F666E] leading-[1.38]">
                        {stat.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* D. Call-to-Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 max-w-[490px]">
                <Link
                  href="#contact"
                  className="group bg-[#111111] hover:bg-[#B77A43] px-5 sm:px-7 py-3.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase text-center transition-colors duration-200 flex items-center justify-center gap-3 flex-1 sm:flex-initial"
                >
                  <span>Get a Free Proposal</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>

                <a
                  href="https://wa.me/919424708016?text=Hi%20Architect%20Rohan%20Shahoo,%20I%20want%20to%20discuss%20building%20my%20home%20in%20Nagpur."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#111111]/30 hover:border-[#111111] bg-transparent hover:bg-[#111111] hover:text-white px-5 sm:px-7 py-3.5 text-[11px] font-bold tracking-[0.14em] text-[#111111] uppercase text-center transition-colors duration-200 flex items-center justify-center gap-2.5 flex-1 sm:flex-initial"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B77A43]" />
                </a>
              </div>
            </div>

            {/* Right Column: Large Landscape Architectural Slideshow */}
            <div className="w-full">
              <HeroSlideshow images={heroImages} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Accreditation Strip */}
      <div className="relative z-20 w-full border-t border-[#B9B7B0]/60 bg-[#F4F2ED] py-2.5 sm:py-3">
        <div className="container-shell flex items-center justify-center">
          <div className="flex items-center flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-1.5 text-[9.5px] sm:text-[10px] font-mono text-[#444444] uppercase tracking-widest text-center">
            <span>RIBA MEMBER</span>
            <span className="text-[#B77A43]">•</span>
            <span>LEED GOLD CERTIFIED</span>
            <span className="text-[#B77A43]">•</span>
            <span>ARCHITECTURAL DIGEST TOP 100</span>
            <span className="text-[#B77A43]">•</span>
            <span>IIA ACCREDITED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
