"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import type { HeroImageItem } from "@/lib/heroImages";

interface HeroSlideshowProps {
  images: HeroImageItem[];
}

const SLIDE_INTERVAL_MS = 4500;

export default function HeroSlideshow({ images }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const slideCount = images.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  const advanceSlide = useCallback(() => {
    if (slideCount <= 1) return;
    setActiveIndex((current) => (current + 1) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1 || prefersReducedMotion) return;
    const timer = setInterval(advanceSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [advanceSlide, prefersReducedMotion, slideCount]);

  if (slideCount === 0) {
    return null;
  }

  return (
    <div
      className="hero-frame-126 relative w-full md:max-w-[600px] mx-auto lg:ml-auto lg:mr-0 aspect-[1408/1117] rounded-[16px] overflow-hidden select-none pointer-events-none bg-[#E6E3DC]"
      aria-hidden="true"
    >
      {images.map((image, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={image.src}
            className="absolute inset-0 will-change-[opacity]"
            style={{
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 10 : 0,
              transition: prefersReducedMotion
                ? "none"
                : isActive
                  ? "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "opacity 700ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="eager"
              fetchPriority={idx === 0 ? "high" : "auto"}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 600px, 55vw"
              className="object-contain object-center block"
            />
          </div>
        );
      })}
    </div>
  );
}
