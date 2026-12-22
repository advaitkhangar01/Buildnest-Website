"use client";

import { useState } from "react";
import Image from "next/image";
import AdaptiveImage, { getImageDimensions } from "@/components/AdaptiveImage";

interface ProjectDetailGalleryProps {
  images: string[];
  projectTitle: string;
}

export default function ProjectDetailGallery({
  images,
  projectTitle,
}: ProjectDetailGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="columns-1 sm:columns-2 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="break-inside-avoid w-full block text-left group rounded-2xl overflow-hidden bg-white border border-border-luxury p-2 shadow-3d-sm hover:shadow-3d-md hover:border-accent/50 transition-all duration-300 cursor-pointer"
            aria-label={`View ${projectTitle} perspective ${idx + 1}`}
          >
            <div className="rounded-xl overflow-hidden bg-bg-luxury">
              <AdaptiveImage
                src={src}
                alt={`${projectTitle} - Architectural View ${idx + 1}`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="px-2 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold text-muted-luxury">
              <span>View 0{idx + 1}</span>
              <span className="text-accent uppercase tracking-wider opacity-80 group-hover:opacity-100">
                Expand ↗
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 select-none"
          onClick={() => setActiveIndex(null)}
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white mb-4 px-1">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-widest">
                {activeIndex + 1} / {images.length}
              </span>
              <span className="text-sm font-semibold text-white/85 font-heading hidden sm:inline">
                {projectTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="text-white text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors px-4 py-2 rounded-full bg-white/10 border border-white/20 cursor-pointer"
            >
              ✕ Close
            </button>
          </div>

          <div
            className="relative max-h-[80vh] max-w-[92vw] flex items-center justify-center rounded-2xl overflow-hidden border border-white/15 bg-black/70 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const activeSrc = images[activeIndex];
              const { width, height } = getImageDimensions(activeSrc);
              return (
                <Image
                  src={activeSrc}
                  alt={`${projectTitle} - View ${activeIndex + 1}`}
                  width={width}
                  height={height}
                  quality={95}
                  priority
                  sizes="90vw"
                  className="max-h-[75vh] max-w-[88vw] w-auto h-auto object-contain block"
                />
              );
            })()}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) =>
                      prev !== null ? (prev - 1 + images.length) % images.length : 0
                    );
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 border border-white/20 text-white font-bold flex items-center justify-center hover:bg-accent hover:border-accent transition-colors cursor-pointer"
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) =>
                      prev !== null ? (prev + 1) % images.length : 0
                    );
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/75 border border-white/20 text-white font-bold flex items-center justify-center hover:bg-accent hover:border-accent transition-colors cursor-pointer"
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
