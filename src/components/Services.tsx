"use client";

import { useState, memo, useCallback } from "react";
import AdaptiveImage from "@/components/AdaptiveImage";
import { SERVICES_DATA, ServiceItem } from "@/data/servicesData";

const ServiceIcon = memo(({ type }: { type: ServiceItem["iconType"] }) => {
  switch (type) {
    case "architecture":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12h18M12 3v18M4 4l16 16M20 4L4 20" opacity="0.15" />
          <rect x="5" y="5" width="14" height="14" rx="2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v8M8 12h8" />
          <circle cx="12" cy="12" r="2" strokeWidth="1.5" />
        </svg>
      );
    case "construction":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 18h18M6 18V6a2 2 0 012-2h8a2 2 0 012 2v12" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 9h12M6 14h12" />
          <circle cx="12" cy="6" r="1.5" strokeWidth="1.5" />
        </svg>
      );
    case "interior":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 19h16M7 19v-8a3 3 0 016 0v8M13 15h4a2 2 0 012 2v2" />
          <line x1="10" y1="7" x2="10" y2="7.01" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="11" x2="16" y2="11.01" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "renovation":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3m10-11v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 19l2 2m0-2l-2 2" />
        </svg>
      );
    case "liaisoning":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "pmc":
      return (
        <svg className="w-6 h-6 stroke-accent" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6l4 2" />
        </svg>
      );
  }
});
ServiceIcon.displayName = "ServiceIcon";

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  const handleMouseEnterItem = useCallback((idx: number) => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setActiveIdx(idx);
      setExpandedIdx(idx);
    }
  }, []);

  const handleToggleItem = useCallback((idx: number) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
    setActiveIdx(idx);
  }, []);

  return (
    <section
      id="services"
      className="relative section-shell bg-white border-b border-border-luxury/60"
    >
      <div className="container-shell">
        <div className="flex flex-col gap-3.5 mb-6 lg:mb-8 max-w-[700px]">
          <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
            <span className="w-6 h-[1px] bg-accent inline-block" />
            02 / Core Offerings
          </span>
          <h2 className="section-heading text-[clamp(28px,3.6vw,48px)] text-text-luxury leading-[1.1] font-bold">
            Custom Residential Architecture <span className="font-body font-light">&amp;</span> Construction.
          </h2>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 items-start">
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 h-fit">
            <div className="relative w-full rounded-2xl border border-border-luxury bg-bg-luxury p-3.5 pt-8 flex flex-col justify-between gap-3 overflow-hidden shadow-3d-md">
              <div className="absolute top-3 left-5 text-[9px] font-mono tracking-wider text-muted-luxury uppercase">
                LAT_LON: 21.14° N, 79.08° E
              </div>
              <div className="absolute top-3 right-5 text-[9px] font-mono tracking-wider text-muted-luxury uppercase">
                SCALE: 1:50
              </div>

              <div className="w-full relative rounded-xl overflow-hidden border border-border-luxury bg-white">
                <AdaptiveImage
                  src={SERVICES_DATA[activeIdx].image}
                  alt={SERVICES_DATA[activeIdx].title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="max-h-[360px]"
                  imgClassName="object-cover w-full h-full"
                />
              </div>

              <div className="flex justify-between items-end mt-1">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-mono text-muted-luxury uppercase">System block ID</span>
                  <span className="text-[12px] font-mono font-medium text-text-luxury">
                    SYS_ID: BN_CORE_0{activeIdx + 1}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-[10px] font-mono text-muted-luxury uppercase">Engineering spec</span>
                  <span className="text-[12px] font-mono font-medium text-accent">
                    {SERVICES_DATA[activeIdx].technicalSpecs.label}: {SERVICES_DATA[activeIdx].technicalSpecs.value}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-0 border-t border-border-luxury/60 mt-4 lg:mt-0">
            {SERVICES_DATA.map((service, idx) => {
              const isExpanded = idx === expandedIdx;
              return (
                <div
                  key={service.title}
                  onMouseEnter={() => handleMouseEnterItem(idx)}
                  className={`group border-b border-border-luxury/60 transition-colors duration-200 ${
                    isExpanded ? "bg-bg-luxury/40" : "hover:bg-bg-luxury/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleItem(idx)}
                    className="w-full flex items-center justify-between py-3.5 sm:py-4.5 text-left cursor-pointer px-2 gap-3"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-3 sm:gap-5 min-w-0 flex-1">
                      <span className="text-[11px] sm:text-[12px] font-mono text-accent font-bold tracking-wider shrink-0">
                        {service.index} /
                      </span>

                      <div className="p-2 bg-bg-luxury rounded-lg border border-border-luxury shrink-0">
                        <ServiceIcon type={service.iconType} />
                      </div>

                      <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                        <h3 className="text-[clamp(16px,1.5vw,20px)] font-bold tracking-tight text-text-luxury font-heading group-hover:text-primary transition-colors duration-200 leading-snug">
                          {service.title}
                        </h3>
                        <span className="text-[12px] text-muted-luxury font-normal hidden md:inline-block leading-snug">
                          {service.tagline}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-all duration-200 shrink-0 ${
                        isExpanded
                          ? "bg-accent border-accent text-white rotate-45"
                          : "border-border-luxury group-hover:border-accent text-muted-luxury group-hover:text-accent"
                      }`}
                    >
                      <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="pb-5 pl-2 sm:pl-16 pr-2 flex flex-col gap-3.5">
                      <span className="text-[11.5px] text-accent font-semibold md:hidden uppercase tracking-wider font-mono">
                        {service.tagline}
                      </span>

                      <p className="text-muted-luxury text-[14px] sm:text-[15px] leading-[1.65] font-normal max-w-[54ch]">
                        {service.description}
                      </p>

                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-luxury">
                          Deliverables &amp; Focus Areas
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                          {service.highlights.map((highlight, hIdx) => (
                            <div key={hIdx} className="flex items-center gap-2.5 text-[13px] text-text-luxury/85">
                              <span className="w-1.5 h-1.5 rotate-45 bg-accent flex-shrink-0" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-1 lg:hidden rounded-xl overflow-hidden border border-border-luxury bg-bg-luxury">
                        <div className="relative w-full aspect-[16/10] bg-white">
                          <AdaptiveImage
                            src={service.image}
                            alt={service.title}
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col min-[390px]:flex-row justify-between items-start min-[390px]:items-center gap-1 text-[9.5px] font-mono text-white/90 bg-primary px-3.5 py-2">
                          <span className="truncate max-w-full">COORD: 21.14° N, 79.08° E</span>
                          <span className="text-white font-semibold truncate max-w-full">{service.technicalSpecs.label}: {service.technicalSpecs.value}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
