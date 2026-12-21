"use client";

import { useState, useCallback } from "react";
import { QUALITY_PROMISES_DATA } from "@/data/qualityPromiseData";

export default function QualityPromise() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const toggleExpandedCard = useCallback((idx: number) => {
    setExpandedCard((prev) => (prev === idx ? null : idx));
  }, []);

  return (
    <section
      id="quality"
      className="relative py-12 sm:py-16 lg:py-24 bg-white border-b border-border-luxury/60"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 lg:mb-14">
          <div className="lg:col-span-8">
            <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              06 / Standards
            </span>
            <h2 className="section-heading text-[clamp(32px,4.5vw,52px)] text-text-luxury leading-[1.1] font-bold">
              The Quality Promise. Guaranteed.
            </h2>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="text-muted-luxury text-[14px] sm:text-[15px] leading-[1.75] font-normal">
              We stand behind the engineering of our structures. Buildnest offers long-term warranties on structural stability, civil waterproofing, and dampage &amp; seepage protection.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {QUALITY_PROMISES_DATA.map((promise, idx) => {
            const isExpanded = expandedCard === idx;
            return (
              <div
                key={promise.title}
                className="border border-border-luxury rounded-2xl p-6 sm:p-8 bg-bg-luxury/50 shadow-3d-sm flex flex-col gap-5 h-full"
              >
                <div className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <div className="flex-1 h-[1px] bg-border-luxury" />
                  <span className="text-[10px] font-bold tracking-[0.1em] text-muted-luxury font-heading">
                    SPEC: 0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[20px] font-bold tracking-tight text-text-luxury font-heading">
                    {promise.title}
                  </h3>
                  <p className="text-muted-luxury text-[14px] leading-[1.65] font-normal">
                    {promise.description}
                  </p>
                </div>

                <div className="mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() => toggleExpandedCard(idx)}
                    className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-accent uppercase hover:text-accent/80 transition-colors cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? "Hide Details" : "View Detailed Specs"}</span>
                    <svg
                      className={`w-3.5 h-3.5 stroke-[2.5px] stroke-current fill-none transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                </div>

                {isExpanded && (
                  <div className="pt-5 border-t border-border-luxury/60">
                    <ul className="flex flex-col gap-3.5 text-[13px] text-muted-luxury font-normal">
                      {promise.details.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex flex-col gap-1 text-left">
                          <div className="flex items-center gap-2 font-semibold text-text-luxury">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                            <span>{item.label}</span>
                          </div>
                          <span className="pl-3.5 text-muted-luxury leading-relaxed">
                            {item.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
