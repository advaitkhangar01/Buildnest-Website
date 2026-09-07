"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import TiltCard3D from "@/components/TiltCard3D";
import { useParallax } from "@/lib/animations/useParallax";

const projects = [
  {
    title: "Civil Lines Family Home",
    slug: "residence-of-concrete-elements",
    category: "Family House",
    image: "/images/projects/property-1/img_3882.webp",
    location: "Civil Lines, Nagpur",
    span: "lg:col-span-7 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[3/2.2]",
  },
  {
    title: "MIHAN Modern Estate & Agency",
    slug: "corporate-innovation-hq",
    category: "Executive Residence",
    image: "/images/projects/office-site/img_3630.webp",
    location: "Wardha Road / MIHAN, Nagpur",
    span: "lg:col-span-5 aspect-[4/3] sm:aspect-[4/5]",
  },
  {
    title: "Ramdaspeth Luxury Residence",
    slug: "ramdaspeth",
    category: "Luxury Residence",
    image: "/images/projects/ramdaspeth/property_image.webp",
    location: "Ramdaspeth, Nagpur",
    span: "lg:col-span-5 aspect-[4/3] sm:aspect-[4/5]",
  },
  {
    title: "Dharampeth Contemporary Villa",
    slug: "dharampeth",
    category: "Contemporary Villa",
    image: "/images/projects/dharampeth/property_image.webp",
    location: "Dharampeth, Nagpur",
    span: "lg:col-span-7 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[3/2.2]",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);

  useParallax({ triggerRef: sectionRef, targetRef: shape1Ref, yFrom: -70, yTo: 70 });
  useParallax({ triggerRef: sectionRef, targetRef: shape2Ref, yFrom: -120, yTo: 120 });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-12 sm:py-16 lg:py-32 bg-bg-luxury border-b border-border-luxury/50 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div 
          style={{ background: "radial-gradient(circle at center, rgba(15, 92, 105, 0.05) 0%, transparent 70%)" }}
          className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full pointer-events-none" 
        />
        <div 
          style={{ background: "radial-gradient(circle at center, rgba(166, 107, 61, 0.05) 0%, transparent 70%)" }}
          className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none" 
        />
        
        <div
          ref={shape1Ref}
          className="absolute top-[45%] left-0 w-full h-[0.5px] bg-gradient-to-r from-transparent via-text-luxury/5 to-transparent pointer-events-none [will-change:transform]"
        />

        <div className="absolute left-[3%] top-[15%] flex flex-col gap-12 text-text-luxury/10 text-[9px] font-mono tracking-[0.2em] uppercase">
          <span>AXIS_A // L.01</span>
          <span>AXIS_B // L.02</span>
          <span>AXIS_C // L.03</span>
        </div>

        <div
          ref={shape2Ref}
          className="absolute right-[5%] top-[10%] w-[320px] h-[320px] rounded-[50px] border border-dashed border-accent/10 flex items-center justify-center opacity-60 pointer-events-none [will-change:transform]"
        >
          <div className="w-[180px] h-[180px] rounded-[30px] border border-accent/5" />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-6 lg:mb-8">
          <div className="flex flex-col gap-5 max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              03 / Our Work
            </span>
            <h2 className="section-heading text-[clamp(36px,5vw,56px)] text-text-luxury leading-[1.1] font-bold">
              Built Across Nagpur. Real Homes, Real Craft.
            </h2>
          </div>
          <div>
            <Link
              href="/projects"
              className="text-xs font-bold tracking-[0.15em] text-text-luxury hover:text-accent uppercase flex items-center gap-3 group transition-colors"
            >
              Explore All Completed Homes
              <svg
                className="w-4 h-4 stroke-text-luxury group-hover:stroke-accent transition-colors duration-300 transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`${project.span}`}
            >
              <TiltCard3D maxTilt={7} className="h-full">
                <Link href={`/projects/${project.slug}`} className="block h-full cursor-pointer">
                  <div className="relative w-full h-full overflow-hidden rounded-[20px] bg-border-luxury group preserve-3d shadow-3d-md specular-border">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[2.5s] ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 opacity-70 group-hover:opacity-90 transition-opacity duration-500 ease-in-out" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col justify-end text-bg-luxury z-10 preserve-3d">
                      <span className="text-[11px] sm:text-xs font-bold tracking-[0.15em] text-accent uppercase mb-1.5 translate-z-20">
                        {project.category}
                      </span>
                      
                      <h3 className="text-[20px] sm:text-[30px] font-bold tracking-tight text-white font-heading mb-2 sm:mb-3 translate-y-0 lg:translate-y-2 lg:group-hover:translate-y-0 transition-transform duration-500 ease-out translate-z-30 drop-shadow-md">
                        {project.title}
                      </h3>
                      
                      <div className="h-auto opacity-95 mt-2 lg:mt-0 lg:h-0 lg:opacity-0 lg:group-hover:h-auto lg:group-hover:opacity-95 overflow-hidden transition-all duration-500 ease-out flex items-center justify-between translate-z-20">
                        <span className="text-sm font-medium tracking-wide text-bg-luxury">
                          {project.location}
                        </span>
                        
                        <span className="text-[11px] font-bold tracking-[0.15em] text-white uppercase flex items-center gap-2">
                          Explore
                          <svg
                            className="w-3.5 h-3.5 stroke-white"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>

                    <div className="absolute inset-0 border border-white/10 pointer-events-none rounded-[20px] transition-all duration-500 group-hover:border-accent/40 translate-z-10" />
                  </div>
                </Link>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
