"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

export default function HeroConstructionLottie() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = containerRef.current;
    const target = animContainerRef.current;
    if (!wrapper || !target) return;

    let anim: AnimationItem | null = null;
    let observer: IntersectionObserver | null = null;
    let cancelled = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("lottie-web").then((lottieModule) => {
      if (cancelled || !target) return;
      const lottie = lottieModule.default;

      anim = lottie.loadAnimation({
        container: target,
        renderer: "svg",
        loop: !prefersReducedMotion,
        autoplay: !prefersReducedMotion,
        path: "/animations/construction-animation.json",
        rendererSettings: {
          preserveAspectRatio: "xMidYMid meet",
        },
      });

      if (prefersReducedMotion) {
        anim.addEventListener("DOMLoaded", () => {
          anim?.goToAndStop(150, true);
        });
      } else if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (!anim) return;
            if (entry.isIntersecting) {
              anim.play();
            } else {
              anim.pause();
            }
          },
          { threshold: 0.1 }
        );
        observer.observe(wrapper);
      }
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      anim?.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[620px] aspect-square flex items-center justify-center"
    >
      <div
        ref={animContainerRef}
        className="w-full h-full scale-[1.08] sm:scale-[1.12] origin-center"
        role="img"
        aria-label="Isometric residential construction animation"
      />
    </div>
  );
}
