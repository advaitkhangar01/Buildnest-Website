import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";

const PILLARS = [
  {
    num: "01",
    title: "Strong Foundation Guarantee",
    description: "Every house plan undergoes structural engineering checks using certified ISI Mark steel (Kamdhenu, Fortune) and UltraTech / Ambuja cement to guarantee 50+ year safety.",
  },
  {
    num: "02",
    title: "Summer-Cool Home Design",
    description: "Smart room orientation, natural air ventilation, and shaded windows designed specifically to cut summer AC power bills by up to 30%.",
  },
  {
    num: "03",
    title: "Top Wood & Marble Finish",
    description: "Working directly with master stonemasons, Italian marble fitters, and termite-proof woodwork specialists for long-lasting quality.",
  },
  {
    num: "04",
    title: "100% Fixed Budget Guarantee",
    description: "Single-point architect responsibility from NMC/NIT/MRDA municipal sanction drawings to ready-to-move key handover under one locked contract.",
  },
];

const TIMELINE = [
  {
    year: "2012",
    title: "Firm Started in Nagpur",
    description: "Founded in Nagpur as a specialized residential architectural practice designing custom family homes.",
  },
  {
    year: "2016",
    title: "Civil Construction Expansion",
    description: "Expanded into full civil construction, luxury bungalows, and structural engineering.",
  },
  {
    year: "2020",
    title: "Single-Contract Home Building",
    description: "Pioneered single-contract complete house construction, taking complete responsibility for materials and execution from foundation to handover.",
  },
  {
    year: "2024",
    title: "150+ Homes Delivered",
    description: "Completed over 150+ family homes and luxury bungalows across Nagpur and Central India with zero budget overruns.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] pb-16 sm:pb-20">
        <section className="relative py-12 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-accent font-mono text-xs uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Our Heritage &amp; Agency Story // 01
                </div>

                <h1 className="section-heading text-[clamp(2rem,4.5vw,4rem)] font-extrabold tracking-tight leading-[1.02] text-white">
                  Strong Foundations. <br />
                  <span className="text-accent">Quality Construction.</span>
                </h1>

                <p className="text-lg sm:text-xl text-bg-luxury/90 font-normal max-w-2xl leading-relaxed">
                  Founded by Rohan Shahoo, Buildnest was created to give Nagpur homeowners great house designs combined with reliable construction quality. We build strong family homes across Nagpur and Central India.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-6 text-sm font-mono text-bg-luxury font-bold">
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-bold">15+</span> Years Experience
                  </div>
                  <div className="h-4 w-[1px] bg-white/30" />
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-bold">150+</span> Homes Built
                  </div>
                  <div className="h-4 w-[1px] bg-white/30" />
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-bold">100%</span> Fixed Budget
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative p-4 bg-white/10 border border-white/20 shadow-lg space-y-4">
                  <AdaptiveImage
                    src="/images/tiles/p3.webp"
                    alt="Buildnest Agency Heritage"
                    priority
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="bg-black/40"
                    imgClassName="opacity-90"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-3 right-3 px-3 py-1 bg-accent text-white text-xs font-mono tracking-widest uppercase font-bold">
                      EST. 2012 // NAGPUR
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-xs font-mono tracking-widest text-accent uppercase block font-bold">Leadership &amp; Philosophy</span>
                      <h2 className="text-lg font-bold text-white">Rohan Shahoo &amp; Agency Team</h2>
                    </div>
                  </AdaptiveImage>

                  <div className="p-3 bg-white/10 border border-white/15 text-sm text-bg-luxury leading-relaxed font-medium">
                    “True quality means strong foundations, summer-cool rooms, and zero budget overruns.”
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14 border-b border-border-luxury">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-mono text-accent uppercase tracking-widest block font-bold">
                  The Buildnest Commitment
                </span>
                <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-text-luxury">
                  Building Quality Homes That Last.
                </h2>
                <p className="text-lg text-text-luxury leading-relaxed font-normal">
                  We believe a great home is not just about fancy decoration—it is about strong foundations, summer-cool layouts, and durable materials that last for decades.
                </p>
                <p className="text-lg text-text-luxury leading-relaxed font-normal">
                  Under the leadership of Rohan Shahoo and our experienced team of civil engineers, architects, and interior designers, Buildnest has built a strong reputation for delivering high-quality family homes across Nagpur.
                </p>
                <div className="pt-4 flex items-center gap-8 border-t border-border-luxury">
                  <div>
                    <span className="text-3xl font-extrabold text-accent">150+</span>
                    <span className="block text-xs uppercase tracking-wider text-text-luxury font-bold">Homes Built</span>
                  </div>
                  <div className="h-8 w-[1px] bg-border-luxury" />
                  <div>
                    <span className="text-3xl font-extrabold text-text-luxury">100%</span>
                    <span className="block text-xs uppercase tracking-wider text-text-luxury font-bold">Fixed Budget</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-text-luxury border border-border-luxury overflow-hidden shadow-md">
                  <AdaptiveImage
                    src="/images/projects/ramdaspeth/property_image.webp"
                    alt="Buildnest House Construction"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="p-4 sm:p-5 bg-bg-luxury border-t border-border-luxury text-sm text-text-luxury font-mono font-bold">
                    <span className="font-extrabold text-accent block">BUILDNEST AGENCY // NAGPUR</span>
                    <span>100% Fixed Price House Construction in Nagpur</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14 bg-white border-b border-border-luxury">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">
                Our Guarantees
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-text-luxury">
                The Four Guarantees of Buildnest
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-6 bg-bg-luxury rounded-2xl border border-border-luxury shadow-3d-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <span className="text-3xl font-extrabold text-accent font-mono block mb-3">
                      {pillar.num}
                    </span>
                    <h3 className="text-xl font-bold text-text-luxury mb-2">{pillar.title}</h3>
                  </div>
                  <p className="text-sm font-normal text-muted-luxury leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">
                Growth &amp; Experience
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-text-luxury">
                Our Journey in Nagpur
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="p-6 bg-white rounded-2xl border border-border-luxury shadow-3d-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="text-3xl font-extrabold text-primary mb-2">{item.year}</div>
                    <h3 className="text-lg font-bold text-text-luxury mb-2">{item.title}</h3>
                  </div>
                  <p className="text-sm font-normal text-muted-luxury leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-text-luxury text-bg-luxury text-center">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Ready to Build Your Home in Nagpur?
            </h2>
            <p className="mt-4 text-bg-luxury/85 text-base sm:text-lg font-normal">
              Talk directly with Architect Rohan Shahoo and get a clear 3D floor plan and fixed-cost construction estimate.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-accent text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-text-luxury transition-colors"
              >
                Talk to Architect Rohan Shahoo
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
