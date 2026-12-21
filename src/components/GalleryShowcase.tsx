"use client";

import { useState } from "react";
import Image from "next/image";
import AdaptiveImage, { getImageDimensions, isPortraitDimensions } from "@/components/AdaptiveImage";

interface GalleryShowcaseProps {
  galleryImages: string[];
  projectTitle: string;
}

export default function GalleryShowcase({ galleryImages, projectTitle }: GalleryShowcaseProps) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);

  return (
    <>
      <section className="py-16 bg-bg-luxury border-b border-border-luxury/60">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-accent inline-block" />
                04 / Architectural Visual Documentation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-luxury font-heading">
                Adaptive Gallery &amp; Perspectives ({galleryImages.length} Views)
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-text-luxury/60 uppercase tracking-widest hidden sm:inline">
                Natural Aspect Ratio Matching
              </span>
              <span className="px-3 py-1 bg-white border border-border-luxury text-[11px] font-bold font-mono text-accent uppercase">
                {galleryImages.length} High-Res Shots
              </span>
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {galleryImages.map((img, idx) => {
              const portrait = isPortraitDimensions(img);
              return (
                <div
                  key={idx}
                  onClick={() => setActiveGalleryIndex(idx)}
                  className="break-inside-avoid cursor-pointer group relative overflow-hidden bg-text-luxury border border-border-luxury shadow-3d-sm transition-colors duration-200 hover:border-accent"
                >
                  <AdaptiveImage
                    src={img}
                    alt={`${projectTitle} - Architectural View ${idx + 1}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-5">
                      <div className="self-end">
                        <span className="px-2.5 py-1 bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-widest">
                          {portrait ? "Portrait View" : "Perspective"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-white">
                        <span className="font-mono text-xs text-white/80 font-bold">
                          Shot 0{idx + 1}
                        </span>
                        <span className="px-3 py-1.5 bg-white text-text-luxury font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                          Expand Fullscreen
                        </span>
                      </div>
                    </div>
                  </AdaptiveImage>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {activeGalleryIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 select-none"
          onClick={() => setActiveGalleryIndex(null)}
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white mb-4 px-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-accent text-white font-mono text-xs font-bold uppercase tracking-widest">
                View 0{activeGalleryIndex + 1} / 0{galleryImages.length}
              </span>
              <span className="text-sm font-semibold text-white/80 font-heading hidden sm:inline">
                {projectTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveGalleryIndex(null)}
              className="text-white text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors px-4 py-2 bg-white/10 border border-white/20 flex items-center gap-2 cursor-pointer"
            >
              ✕ Close Preview
            </button>
          </div>

          <div
            className="relative max-h-[78vh] max-w-[92vw] flex items-center justify-center overflow-hidden border border-white/20 bg-black/80 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const activeSrc = galleryImages[activeGalleryIndex];
              const { width, height } = getImageDimensions(activeSrc);
              return (
                <Image
                  src={activeSrc}
                  alt={`${projectTitle} Gallery Fullview`}
                  width={width}
                  height={height}
                  quality={95}
                  priority
                  sizes="90vw"
                  className="max-h-[74vh] max-w-[88vw] w-auto h-auto object-contain block"
                />
              );
            })()}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveGalleryIndex((prev) =>
                  prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : 0
                );
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 border border-white/20 text-white font-mono font-bold flex items-center justify-center hover:bg-accent hover:border-accent transition-colors cursor-pointer"
              aria-label="Previous Image"
            >
              ←
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveGalleryIndex((prev) =>
                  prev !== null ? (prev + 1) % galleryImages.length : 0
                );
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 border border-white/20 text-white font-mono font-bold flex items-center justify-center hover:bg-accent hover:border-accent transition-colors cursor-pointer"
              aria-label="Next Image"
            >
              →
            </button>
          </div>

          <div
            className="w-full max-w-6xl mt-4 flex items-center justify-between text-xs font-mono text-white/80 bg-white/10 p-3 border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <span>[BUILDNEST HIGH-RESOLUTION ARCHITECTURAL PERSPECTIVE]</span>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() =>
                  setActiveGalleryIndex((prev) =>
                    prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : 0
                  )
                }
                className="hover:text-accent font-bold uppercase flex items-center gap-1 cursor-pointer"
              >
                ← Previous
              </button>
              <span>|</span>
              <button
                type="button"
                onClick={() =>
                  setActiveGalleryIndex((prev) =>
                    prev !== null ? (prev + 1) % galleryImages.length : 0
                  )
                }
                className="hover:text-accent font-bold uppercase flex items-center gap-1 cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
