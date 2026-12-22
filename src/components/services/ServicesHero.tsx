import Link from "next/link";
import AdaptiveImage from "@/components/AdaptiveImage";
import { SERVICES_DATA } from "@/data/servicesData";

export default function ServicesHero() {
  return (
    <section className="relative py-12 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
      {/* Subtle Blueprint Grid + Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-[0.07]" />
        <div className="absolute -top-32 right-0 w-[520px] h-[520px] bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-10 w-[380px] h-[380px] bg-accent/15 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Quick Jump Pills */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-accent font-mono text-xs uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-accent" />
              House Design &amp; Construction Services // Nagpur
            </div>

            <h1 className="section-heading text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold tracking-tight leading-[1.04] text-white">
              Complete Home Building. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                Fixed Budget Guarantee.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-bg-luxury/85 font-medium max-w-xl leading-relaxed">
              From Vastu-verified 2D/3D architecture and NMC sanctions to A-grade civil construction and bespoke woodwork—explore every stage backed by real homes built across Nagpur.
            </p>

            {/* Quick-Jump Pills */}
            <div className="pt-2">
              <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-white/60 mb-3">
                Jump to Service Discipline
              </span>
              <div className="flex flex-wrap gap-2.5">
                {SERVICES_DATA.map((srv) => (
                  <a
                    key={srv.id}
                    href={`#service-${srv.id}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 hover:border-accent hover:bg-accent text-xs font-semibold text-white transition-all duration-200"
                  >
                    <span className="font-mono text-accent group-hover:text-white">{srv.index}</span>
                    <span>{srv.shortLabel}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="px-7 py-3.5 bg-accent text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-white hover:text-text-luxury transition-all duration-200"
              >
                Book Free Site Consultation
              </Link>
              <Link
                href="/projects"
                className="px-7 py-3.5 border border-white/25 text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:border-accent hover:text-accent transition-all duration-200"
              >
                Explore All Projects →
              </Link>
            </div>
          </div>

          {/* Right Column: Asymmetric 3-Photo Real Nagpur Project Mosaic */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
              {/* Primary Tall Feature */}
              <Link
                href="/projects/ramdaspeth"
                className="col-span-12 sm:col-span-7 group relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-2xl"
              >
                <div className="relative h-[260px] sm:h-[390px] w-full">
                  <AdaptiveImage
                    src="/images/projects/ramdaspeth/property_image.webp"
                    alt="Ramdaspeth Luxury Residence built by Buildnest Nagpur"
                    priority
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold block">
                        Turnkey Residence
                      </span>
                      <p className="text-sm font-bold text-white">Ramdaspeth, Nagpur · 7,800 sq ft</p>
                    </div>
                    <span className="text-xs font-mono text-white/80 group-hover:text-accent transition-colors">
                      View →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Stacked Right Pair */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
                <Link
                  href="/projects/dharampeth"
                  className="group relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-xl"
                >
                  <div className="relative h-[160px] sm:h-[187px] w-full">
                    <AdaptiveImage
                      src="/images/projects/dharampeth/drawing_room1.webp"
                      alt="Dharampeth custom home interior and woodwork"
                      priority
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold block">
                        Interiors
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-white truncate">
                        Dharampeth Residence
                      </p>
                    </div>
                  </div>
                </Link>

                <div className="group relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-xl">
                  <div className="relative h-[160px] sm:h-[187px] w-full">
                    <AdaptiveImage
                      src="/images/projects/office-site/img_3630.webp"
                      alt="Active civil construction supervision in Nagpur"
                      priority
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold block">
                        Site Execution
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-white truncate">
                        50+ Quality Audits
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
