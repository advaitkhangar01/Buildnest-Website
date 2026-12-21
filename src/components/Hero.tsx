import Link from "next/link";
import ArchitecturalDrawingBg from "@/components/ArchitecturalDrawingBg";
import HeroConstructionLottie from "@/components/HeroConstructionLottie";

export default function Hero() {
  const line1 = "BUILD YOUR";
  const line2 = "DREAM HOME";
  const line3 = "ON TIME.";

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#F4F2ED] text-[#111111] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-32 pb-8 sm:pb-12"
    >
      <ArchitecturalDrawingBg />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-10 lg:px-16 my-6 lg:my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-14 items-center">
          {/* Left Side: Editorial Headline, Description, CTAs */}
          <div className="text-left">
            <h1 className="hero-heading text-[clamp(36px,8.2vw,108px)] leading-[0.95] sm:leading-[0.91] text-[#111111] font-bold tracking-[-0.03em] sm:tracking-[-0.04em] uppercase mb-6 sm:mb-8">
              <span className="block py-0.5">{line1}</span>
              <span className="block py-0.5 text-[#B77A43]">{line2}</span>
              <span className="block py-0.5">{line3}</span>
            </h1>

            <p className="text-[#444444] text-[15px] sm:text-[18px] font-normal leading-[1.65] sm:leading-[1.7] tracking-[0.01em] mb-8 sm:mb-10 max-w-[560px]">
              Nagpur’s trusted residential architect &amp; home builder. We design and build custom bungalows and family houses on a 100% fixed budget, written possession timeline, and zero contractor drama.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 sm:mb-14">
              <Link
                href="#contact"
                className="group bg-[#111111] hover:bg-[#B77A43] px-6 sm:px-7 py-4 sm:py-[18px] text-[11px] font-bold tracking-[0.14em] text-white uppercase text-center transition-colors duration-200 flex items-center justify-center gap-3"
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
                className="border border-[#111111] bg-[#F4F2ED]/80 hover:bg-[#111111] hover:text-white px-6 sm:px-7 py-4 sm:py-[18px] text-[11px] font-bold tracking-[0.14em] text-[#111111] uppercase text-center transition-colors duration-200 flex items-center justify-center gap-3"
              >
                <span>Chat on WhatsApp</span>
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2 min-[390px]:gap-4 pt-5 sm:pt-7 border-t border-[#B9B7B0]/70 max-w-[560px]">
              <div>
                <div className="text-lg min-[390px]:text-xl sm:text-3xl font-bold font-heading text-[#111111] tracking-tight">150+</div>
                <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Homes Built</div>
              </div>
              <div>
                <div className="text-lg min-[390px]:text-xl sm:text-3xl font-bold font-heading text-[#B77A43] tracking-tight">100%</div>
                <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Fixed Budget</div>
              </div>
              <div>
                <div className="text-lg min-[390px]:text-xl sm:text-3xl font-bold font-heading text-[#111111] tracking-tight">15+ Yrs</div>
                <div className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[11px] font-mono uppercase text-[#444444] tracking-wider mt-0.5 leading-snug">Residential Craft</div>
              </div>
            </div>
          </div>

          {/* Right Side: Isometric Construction Lottie Animation */}
          <div className="relative flex items-center justify-center lg:justify-end mt-2 lg:mt-0">
            <HeroConstructionLottie />
          </div>
        </div>
      </div>

      {/* Bottom Architectural Accreditation Strip */}
      <div className="relative z-10 w-full border-t border-[#B9B7B0]/60 bg-[#F4F2ED]/85 py-3.5 px-5 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1440px] flex items-center justify-center">
          <div className="flex items-center flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] font-mono text-[#444444] uppercase tracking-widest text-center">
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
