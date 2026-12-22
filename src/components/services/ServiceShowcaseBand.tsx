"use client";

import { useState } from "react";
import Link from "next/link";
import AdaptiveImage from "@/components/AdaptiveImage";
import { ServiceItem } from "@/data/servicesData";

interface ServiceShowcaseBandProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceShowcaseBand({ service, index }: ServiceShowcaseBandProps) {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const isReversed = index % 2 === 1;
  const activePhoto = service.gallery[selectedPhotoIdx] || service.gallery[0];

  return (
    <section
      id={`service-${service.id}`}
      className={`py-12 sm:py-16 lg:py-20 border-b border-border-luxury/70 ${
        isReversed ? "bg-white" : "bg-bg-luxury"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Visual Column: Main Project Photo + Interactive Thumbnail Strip */}
          <div
            className={`lg:col-span-6 space-y-4 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            {/* Main Featured Project Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-border-luxury bg-text-luxury shadow-3d-sm">
              <div className="relative aspect-[4/3] w-full">
                <AdaptiveImage
                  src={activePhoto.src}
                  alt={`${service.title} — ${activePhoto.caption}`}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-accent font-bold mb-1">
                      Actual Project · {activePhoto.location}
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white leading-snug">
                      {activePhoto.caption}
                    </p>
                  </div>
                  {activePhoto.projectSlug && (
                    <Link
                      href={`/projects/${activePhoto.projectSlug}`}
                      className="px-3.5 py-2 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 text-white text-[11px] font-mono uppercase tracking-wider font-bold hover:bg-accent hover:border-accent transition-colors shrink-0"
                    >
                      View Project →
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* 4-Photo Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {service.gallery.map((photo, idx) => {
                const isSelected = idx === selectedPhotoIdx;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedPhotoIdx(idx)}
                    aria-label={`Show project photo: ${photo.caption}`}
                    aria-pressed={isSelected}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer text-left ${
                      isSelected
                        ? "border-accent ring-2 ring-accent/30 scale-[1.01]"
                        : "border-border-luxury opacity-80 hover:opacity-100 hover:border-text-luxury/40"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full bg-text-luxury">
                      <AdaptiveImage
                        src={photo.src}
                        alt={photo.caption}
                        sizes="(max-width: 1024px) 25vw, 12vw"
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Narrative & Deliverables Column */}
          <div
            className={`lg:col-span-6 space-y-6 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {/* Header & Spec Badge */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold">
                  <span>{service.index} {"//"} Service Discipline</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-mono font-bold uppercase tracking-wider">
                  {service.technicalSpecs.label}: {service.technicalSpecs.value}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-luxury leading-[1.12] font-heading">
                {service.title}
              </h2>

              <p className="text-base sm:text-lg text-accent font-bold italic">
                “{service.tagline}”
              </p>

              <p className="text-base text-muted-luxury leading-relaxed font-medium">
                {service.description}
              </p>
            </div>

            {/* Deliverables Checklist */}
            <div className="p-5 sm:p-6 rounded-2xl border border-border-luxury bg-bg-luxury/70">
              <h3 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-text-luxury mb-3.5">
                Key Deliverables Included
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {service.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-semibold text-text-luxury/90"
                  >
                    <span className="text-accent font-bold mt-0.5 shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3-Step Execution Workflow */}
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-muted-luxury mb-3">
                Execution Workflow
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {service.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded-xl border border-border-luxury bg-white"
                  >
                    <span className="block text-xl font-extrabold text-accent font-mono mb-1">
                      {step.step}
                    </span>
                    <h4 className="text-sm font-bold text-text-luxury mb-1 leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-xs text-muted-luxury leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual Action Links */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <Link
                href={`/contact?service=${service.id}`}
                className="px-6 py-3.5 rounded-lg bg-text-luxury text-bg-luxury font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-200 text-center"
              >
                Book Consultation for {service.shortLabel}
              </Link>
              {service.deepLink ? (
                <Link
                  href={service.deepLink.href}
                  className="px-6 py-3.5 rounded-lg border border-border-luxury bg-white text-text-luxury font-bold text-xs uppercase tracking-widest hover:border-text-luxury transition-all duration-200 text-center"
                >
                  {service.deepLink.label} →
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="px-6 py-3.5 rounded-lg border border-border-luxury bg-white text-text-luxury font-bold text-xs uppercase tracking-widest hover:border-text-luxury transition-all duration-200 text-center"
                >
                  Explore Related Projects →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
