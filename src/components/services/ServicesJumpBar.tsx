"use client";

import { useEffect, useState } from "react";
import { SERVICES_DATA } from "@/data/servicesData";

export default function ServicesJumpBar() {
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);

  useEffect(() => {
    const sections = SERVICES_DATA.map((s) => document.getElementById(`service-${s.id}`)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id.replace("service-", ""));
        }
      },
      {
        rootMargin: "-140px 0px -45% 0px",
        threshold: [0.15, 0.4, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Service Disciplines"
      className="sticky top-[76px] sm:top-[84px] z-30 bg-bg-luxury/95 backdrop-blur-md border-b border-border-luxury shadow-sm"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2 sm:gap-3 py-3 overflow-x-auto no-scrollbar">
          <span className="hidden lg:inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-muted-luxury mr-2 shrink-0">
            Disciplines:
          </span>
          {SERVICES_DATA.map((srv) => {
            const isActive = activeId === srv.id;
            return (
              <a
                key={srv.id}
                href={`#service-${srv.id}`}
                onClick={() => setActiveId(srv.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all duration-200 shrink-0 ${
                  isActive
                    ? "bg-text-luxury text-bg-luxury border-text-luxury shadow-sm"
                    : "bg-white text-text-luxury border-border-luxury hover:border-accent hover:text-accent"
                }`}
              >
                <span className={`font-mono ${isActive ? "text-accent" : "text-muted-luxury"}`}>
                  {srv.index}
                </span>
                <span>{srv.shortLabel}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
