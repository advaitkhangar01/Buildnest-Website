"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function MobileQuickBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 150;
      setIsVisible((prev) => (prev !== next ? next : prev));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-3 right-3 min-[390px]:left-4 min-[390px]:right-4 z-40 md:hidden transition-all duration-200 ${
        isVisible ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-16 opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-[#121518]/95 border border-white/20 p-1.5 min-[375px]:p-2 rounded-2xl shadow-3d-dark flex items-center justify-between gap-1.5 min-[375px]:gap-2">
        <a
          href="https://wa.me/919424708016?text=Hello%20Buildnest%20Team,%20I%20would%20like%20to%20inquire%20about%20a%20new%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-2 min-[375px]:px-2.5 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-white text-[10px] min-[375px]:text-[11px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
        >
          <span>💬</span> WhatsApp
        </a>

        <a
          href="tel:+919424708016"
          className="flex-1 py-2.5 px-2 min-[375px]:px-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white text-[10px] min-[375px]:text-[11px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1 whitespace-nowrap transition-colors border border-white/10"
        >
          <span>📞</span> Call Us
        </a>

        <Link
          href="/contact"
          className="py-2.5 px-2.5 min-[375px]:px-3 bg-accent hover:bg-accent/90 rounded-xl text-white text-[10px] min-[375px]:text-[11px] font-bold tracking-wider uppercase flex items-center justify-center whitespace-nowrap transition-colors shrink-0"
        >
          Inquire ↗
        </Link>
      </div>
    </div>
  );
}
