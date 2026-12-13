"use client";

import { useEffect } from "react";

/**
 * Measures images inside explicitly marked content frames and updates each
 * frame to the source image's intrinsic aspect ratio. This prevents crops
 * caused by fixed Tailwind aspect-ratio utilities without changing intentional
 * full-bleed backgrounds, portraits, logos, or comparison sliders.
 */
export default function AdaptiveImageFrames() {
  useEffect(() => {
    const syncFrame = (img: HTMLImageElement) => {
      if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;

      const frame = img.closest<HTMLElement>('[data-image-frame="natural"]');
      if (!frame) return;

      frame.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
      frame.style.height = "auto";
      frame.dataset.imageRatio = (img.naturalWidth / img.naturalHeight).toFixed(4);
    };

    const scan = (node: ParentNode) => {
      if (node instanceof HTMLImageElement) syncFrame(node);
      node.querySelectorAll?.('img[data-nimg]').forEach((img) => {
        if (img instanceof HTMLImageElement) syncFrame(img);
      });
    };

    const handleLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) syncFrame(event.target);
    };

    document.addEventListener("load", handleLoad, true);
    scan(document);

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element || node instanceof DocumentFragment) scan(node);
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("load", handleLoad, true);
      observer.disconnect();
    };
  }, []);

  return null;
}
