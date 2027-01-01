import Image from "next/image";
import { Ruler, Compass, CheckCircle2, BadgeCheck, CalendarCheck, ShieldCheck } from "lucide-react";
import { BRAND_INTRO_COPY } from "@/data/brandIntroData";

const INTRO_BENEFITS = [
  {
    icon: BadgeCheck,
    title: "Fixed Pricing",
    description: "No surprise cost escalation.",
  },
  {
    icon: CalendarCheck,
    title: "Planned Timelines",
    description: "Defined project milestones.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description: "Attention to execution.",
  },
];

export default function BrandIntro() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4F2ED] via-[#FAF8F4] to-[#FCFBF9] border-b border-border-luxury/60"
    >
      {/* Subtle Architectural Background Gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 55% 50% at 82% 48%, rgba(183, 122, 67, 0.11) 0%, transparent 72%),
            radial-gradient(ellipse 48% 45% at 14% 18%, rgba(15, 92, 105, 0.06) 0%, transparent 70%),
            linear-gradient(135deg, rgba(230, 227, 220, 0.35) 0%, transparent 45%, rgba(183, 122, 67, 0.05) 100%)
          `,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[54fr_46fr] gap-8 sm:gap-10 lg:gap-x-14 xl:gap-x-16 lg:items-center">
          {/* Left Column (Desktop): Minimal Editorial Narrative + Specification Sheet */}
          <div className="contents lg:flex lg:flex-col lg:gap-8 lg:col-start-1 min-w-0">
            {/* 1. Heading & Minimal Editorial Copy */}
            <div className="flex flex-col gap-4 sm:gap-5">
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase flex items-center gap-3">
                <span className="w-8 h-[1px] bg-accent inline-block" />
                01 / Introduction
              </span>

              <h2 className="section-heading text-[clamp(26px,2.8vw,42px)] text-text-luxury leading-[1.12] font-bold tracking-[-0.02em] max-w-[22ch]">
                {BRAND_INTRO_COPY.headingText}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-text-luxury uppercase tracking-wide">
                  <Compass className="w-3.5 h-3.5 text-accent shrink-0" />
                  Precision Engineered
                </span>
                <span className="w-1 h-1 rounded-full bg-border-luxury hidden sm:inline-block" />
                <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-text-luxury uppercase tracking-wide">
                  <Ruler className="w-3.5 h-3.5 text-accent shrink-0" />
                  100% Fixed Price
                </span>
              </div>

              <p className="text-text-luxury/90 text-[15.5px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.6] max-w-[50ch] pt-1">
                {BRAND_INTRO_COPY.paragraph1}
              </p>

              {/* Three Icon-Led Architectural Benefits */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4 sm:gap-0 pt-3 sm:pt-4 border-t border-border-luxury/70">
                {INTRO_BENEFITS.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className={`flex flex-col gap-1.5 min-w-0 ${
                        idx === 0
                          ? "sm:pr-4"
                          : idx === 1
                            ? "sm:px-4 sm:border-l sm:border-border-luxury/70"
                            : "col-span-2 sm:col-span-1 sm:pl-4 sm:border-l sm:border-border-luxury/70 pt-2 sm:pt-0 border-t sm:border-t-0 border-border-luxury/50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-accent shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span className="text-[11.5px] sm:text-[12px] font-bold font-heading uppercase tracking-wide text-text-luxury">
                          {benefit.title}
                        </span>
                      </div>
                      <p className="text-[12px] sm:text-[12.5px] text-muted-luxury leading-snug">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Specification Sheet (Below Image on Mobile, Below Copy on Desktop) */}
            <div className="order-3 lg:order-none min-w-0">
              <div className="border border-border-luxury bg-gradient-to-br from-white via-[#FCFBF9] to-[#F4F2ED]/80 p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-border-luxury/80 pb-2.5">
                  <span className="text-[10px] font-mono tracking-[0.15em] text-accent uppercase font-bold">
                    Specification Sheet
                  </span>
                  <span className="text-[9.5px] font-mono text-muted-luxury">REF: BN-SPEC-01</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  <div className="flex flex-col gap-0.5 sm:border-r sm:border-border-luxury/70 sm:pr-4">
                    <span className="text-[9.5px] font-mono tracking-wider text-muted-luxury uppercase">
                      01 / Location
                    </span>
                    <span className="text-[14px] font-bold text-text-luxury uppercase font-heading tracking-wide">
                      Nagpur, India
                    </span>
                    <span className="text-[9.5px] font-mono text-accent">21.1458° N, 79.0882° E</span>
                  </div>

                  <div className="flex flex-col gap-0.5 sm:border-r sm:border-border-luxury/70 sm:pr-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-border-luxury/70">
                    <span className="text-[9.5px] font-mono tracking-wider text-muted-luxury uppercase">
                      02 / Design Paradigm
                    </span>
                    <span className="text-[14px] font-bold text-text-luxury uppercase font-heading tracking-wide">
                      Modernist / Minimal
                    </span>
                    <span className="text-[9.5px] font-mono text-accent font-medium">10-Year Warranty Guarantee</span>
                  </div>

                  <div className="flex flex-col gap-0.5 pt-3 sm:pt-0 border-t sm:border-t-0 border-border-luxury/70">
                    <span className="text-[9.5px] font-mono tracking-wider text-muted-luxury uppercase">
                      03 / Focus Areas
                    </span>
                    <span className="text-[14px] font-bold text-text-luxury uppercase font-heading tracking-wide">
                      Architecture &amp; Construction
                    </span>
                    <span className="text-[9.5px] font-mono text-accent">Specs to Key Handover</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-luxury/80 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[9.5px] font-mono text-muted-luxury">
                    <span>TOLERANCE THRESHOLD</span>
                    <span className="flex items-center gap-1 font-bold text-accent">
                      <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                      &lt;0.5mm PRECISION
                    </span>
                  </div>
                  <div className="w-full h-1 bg-border-luxury overflow-hidden">
                    <div className="h-full bg-accent w-[99.98%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Uncropped Portrait Architectural Image (Right Column on Desktop, Second on Mobile) */}
          <div className="order-2 lg:order-none lg:col-start-2 flex flex-col items-center lg:items-end min-w-0">
            <div className="w-full max-w-[420px] lg:max-w-[460px] flex flex-col gap-2.5">
              <div className="relative w-full border border-border-luxury bg-gradient-to-br from-[#F4F2ED] via-white to-[#EFECE5] p-2 sm:p-2.5 shadow-3d-sm">
                {/* Architectural Corner Registration Marks */}
                <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-accent/70" />
                <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t border-r border-accent/70" />
                <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b border-l border-accent/70" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent/70" />

                <div className="relative w-full aspect-[1439/1600] overflow-hidden bg-[#E6E3DC]">
                  <Image
                    src="/images/tiles/p4.webp"
                    alt="Completed Buildnest Residential Architectural Elevation in Nagpur"
                    width={1439}
                    height={1600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 420px, 460px"
                    className="w-full h-full object-contain block"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-0.5 text-[10px] font-mono text-muted-luxury uppercase tracking-[0.12em]">
                <span>ARCHITECTURAL REALIZATION // NAGPUR</span>
                <span className="text-accent font-semibold">BUILT AS DESIGNED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
