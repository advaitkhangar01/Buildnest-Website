import Image from "next/image";
import Link from "next/link";
import ArchitecturalDrawingBg from "@/components/ArchitecturalDrawingBg";

export default function Hero() {
  const line1 = "BUILD YOUR";
  const line2 = "DREAM HOME";
  const line3 = "ON TIME.";

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#F4F2ED] text-[#111111] flex flex-col justify-between pt-[76px] sm:pt-[84px]"
    >
      <ArchitecturalDrawingBg />

      {/* Mobile & Tablet Top Architectural Photography (Frameless, Above Fold) */}
      <div className="lg:hidden relative z-10 w-full h-[168px] min-[390px]:h-[190px] sm:h-[240px] md:h-[280px] overflow-hidden shrink-0">
        <Image
          src="/images/projects/manish-nagar/property_image.webp"
          alt="Modern Residential Architecture in Nagpur by Buildnest"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        {/* Smooth Bottom Fade into #F4F2ED */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #F4F2ED 0%, rgba(244, 242, 237, 0.72) 24%, rgba(244, 242, 237, 0.15) 55%, transparent 80%)",
          }}
        />
        <span className="pointer-events-none absolute bottom-3 right-4 text-[9px] font-mono uppercase tracking-[0.16em] text-[#444444]/85">
          MANISH NAGAR RESIDENCE // NAGPUR
        </span>
      </div>

      {/* Desktop Right-Side Edge-to-Edge Architectural Photography (Header Bottom to Hero Bottom) */}
      <div
        className="hidden lg:block absolute top-[84px] right-0 bottom-0 w-[48%] xl:w-[50%] z-[5] pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src="/images/projects/manish-nagar/property_image.webp"
          alt="Modern Residential Architecture in Nagpur by Buildnest"
          fill
          priority
          sizes="50vw"
          className="object-cover object-[center_35%]"
        />
        {/* Smooth Left-Side Horizontal Gradient Fade into #F4F2ED */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #F4F2ED 0%, rgba(244, 242, 237, 0.92) 15%, rgba(244, 242, 237, 0.45) 36%, rgba(244, 242, 237, 0.08) 56%, transparent 74%)",
          }}
        />
        {/* Subtle Bottom-Up Fade above Accreditation Strip */}
        <div
          className="absolute inset-x-0 bottom-0 h-20"
          style={{
            background:
              "linear-gradient(to top, rgba(244, 242, 237, 0.9) 0%, rgba(244, 242, 237, 0.35) 50%, transparent 100%)",
          }}
        />
        {/* Subtle Architectural Datum Bridge Line */}
        <div className="absolute top-[28%] left-0 w-[42%] border-t border-dashed border-[#B9B7B0]/40" />

        {/* Minimalist Project Attribution */}
        <div className="absolute bottom-14 right-8 xl:right-14 flex items-center gap-2 text-[9.5px] font-mono uppercase tracking-[0.16em] text-[#111111]/75 bg-[#F4F2ED]/80 px-2.5 py-1">
          <span className="w-1.5 h-1.5 bg-[#B77A43]" />
          <span>MANISH NAGAR RESIDENCE // NAGPUR</span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container-shell my-auto py-3 sm:py-5 lg:py-6">
        <div className="w-full lg:w-[55%] xl:w-[53%] text-left">
          {/* Architectural Eyebrow Kicker */}
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <span className="w-7 h-[1px] bg-[#B77A43]" />
            <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#444444]">
              Nagpur // Architectural Design &amp; Turnkey Build
            </span>
          </div>

          <h1 className="hero-heading text-[clamp(32px,5vw,84px)] leading-[0.94] text-[#111111] font-bold tracking-[-0.03em] sm:tracking-[-0.04em] uppercase mb-3.5 sm:mb-5">
            <span className="block py-0.5">{line1}</span>
            <span className="block py-0.5 text-[#B77A43]">{line2}</span>
            <span className="block py-0.5">{line3}</span>
          </h1>

          <p className="text-[#444444] text-[clamp(14px,1.2vw,17px)] font-normal leading-[1.6] tracking-[0.01em] mb-5 sm:mb-6 max-w-[540px]">
            Nagpur’s trusted residential architect &amp; home builder. We design and build custom bungalows and family houses on a 100% fixed budget, written possession timeline, and zero contractor drama.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 mb-5 sm:mb-7">
            <Link
              href="#contact"
              className="group bg-[#111111] hover:bg-[#B77A43] px-5 sm:px-7 py-3 sm:py-3.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase text-center transition-colors duration-200 flex items-center justify-center gap-3"
            >
              <span>Get Fixed Home Estimate</span>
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
              className="border border-[#111111]/35 hover:border-[#111111] bg-[#F4F2ED]/85 hover:bg-[#111111] hover:text-white px-5 sm:px-7 py-3 sm:py-3.5 text-[11px] font-bold tracking-[0.14em] text-[#111111] uppercase text-center transition-colors duration-200 flex items-center justify-center gap-3"
            >
              <span>Chat on WhatsApp</span>
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2 min-[390px]:gap-4 pt-3.5 sm:pt-4.5 border-t border-[#B9B7B0]/70 max-w-[540px]">
            <div>
              <div className="text-[clamp(1.125rem,2vw,1.75rem)] font-bold font-heading text-[#111111] tracking-tight">150+</div>
              <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Homes Built</div>
            </div>
            <div>
              <div className="text-[clamp(1.125rem,2vw,1.75rem)] font-bold font-heading text-[#B77A43] tracking-tight">100%</div>
              <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Fixed Budget</div>
            </div>
            <div>
              <div className="text-[clamp(1.125rem,2vw,1.75rem)] font-bold font-heading text-[#111111] tracking-tight">15+ Yrs</div>
              <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Residential Craft</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Accreditation Strip */}
      <div className="relative z-20 w-full border-t border-[#B9B7B0]/60 bg-[#F4F2ED]/95 py-2.5 sm:py-3">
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
