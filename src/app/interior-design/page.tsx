import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { PROJECTS_DATA } from "@/data/projectsData";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Interior Designers in Nagpur | Buildnest",
  description: "Buildnest offers complete home interior design services in Nagpur. Termite-proof teakwood furniture, Italian marble flooring, modular kitchens, and warm ceiling lights.",
  path: "/interior-design",
  keywords: [
    "interior designers in Nagpur",
    "best interior designers in Nagpur",
    "architect and interior designer Nagpur",
    "home interiors Nagpur",
    "modular kitchen Nagpur",
    "false ceiling Nagpur"
  ],
});

const DELIVERABLES = [
  "Termite-Proof Teakwood & Veneer Custom Furniture",
  "Italian Marble Flooring Selection & Mirror Polishing",
  "Warm Concealed Ceiling LED Strip Lighting",
  "Sound-Proof Wall Paneling & Teak Wood Cladding",
  "Custom Sofas, Curtains & Modular Kitchen Fitments"
];

const PROCESS_STEPS = [
  { step: "01", title: "Material & Sample Selection", text: "Touch and select real wood, marble, tile, and fabric samples at our Manish Nagar design agency." },
  { step: "02", title: "Factory Woodwork Cutting", text: "Modular kitchen and wardrobe panels precision-cut in factory workshops for termite-proof fitting." },
  { step: "03", title: "Clean Home Installation", text: "Dust-free on-site assembly and perfect alignment of wardrobes, marble tiles, and lighting." }
];

export default function InteriorServicePage() {
  // Filter for projects containing interiors elements
  const relatedProjects = Object.values(PROJECTS_DATA).filter((project) =>
    project.categoryTag === "interiors" || project.categoryTag === "residential"
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Luxury Interior Design",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Buildnest",
      "url": "https://buildnestnagpur.com"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Nagpur"
    },
    "description": "Transforming bare shell structures into sensory luxury habitats. We specialize in Italian marble, custom joinery, and smart home integration in Nagpur."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Navbar />

      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] pb-16 sm:pb-20">
        {/* Service Hero Header */}
        <section className="relative py-10 sm:py-14 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <div className="absolute inset-0 blueprint-grid opacity-[0.08]" />
            <div className="absolute -top-30 right-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
            <div className="max-w-4xl space-y-5">
              <span className="px-4 py-1.5 bg-white/10 border border-white/20 text-accent font-mono text-xs uppercase tracking-widest">
                Service Spectrum // 03
              </span>
              <h1 className="text-[clamp(2rem,4.5vw,4rem)] font-extrabold tracking-tight leading-[1.02] text-white">
                Home Interior <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                  Design & Woodwork.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-bg-luxury/90 font-medium max-w-2xl leading-relaxed">
                Warm ceiling lighting, Italian marble flooring, modular kitchens, and termite-proof teakwood furniture built to last.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Detailed Overview */}
        <section className="section-shell border-b border-border-luxury/50">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-mono tracking-widest uppercase text-accent font-bold">
                  Woodwork & Quality Guarantee
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Durable Materials & Flawless Furniture Fitting.
                </h2>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  Great interior design is about comfort, elegance, and durability. We select premium materials that resist wear and dampness—including seasoned teakwood, Italian marble, anti-scratch laminates, and stainless steel fittings. Our concealed lighting profiles create warm, cozy living rooms and bedrooms without harsh glare.
                </p>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  Every modular kitchen, wardrobe unit, and TV panel is custom-manufactured in factory workshops. By using computer-guided cutting machines, we achieve seamless door alignments and termite-proof fits that traditional local carpenters cannot guarantee.
                </p>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div className="bg-white border border-border-luxury p-3 shadow-sm">
                  <AdaptiveImage
                    src="/images/services/interior.webp"
                    alt="Luxury home interior design with custom wood wall paneling and warm concealed ceiling lighting"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <div className="bg-white border border-border-luxury p-8 shadow-sm h-fit">
                  <h3 className="text-lg font-bold mb-6 font-mono border-b border-border-luxury pb-3 text-text-luxury">
                    INTERIOR DELIVERABLES
                  </h3>
                  <ul className="space-y-4">
                    {DELIVERABLES.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-xs font-bold shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-sm font-medium text-text-luxury">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Process */}
        <section className="section-shell bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Design Realization
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                How We Create
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.step} className="p-8 border border-white/10 bg-white/[0.02] space-y-4">
                  <span className="text-5xl font-extrabold text-accent font-mono block">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-bg-luxury/70 text-sm leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Gallery */}
        <section className="section-shell">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Interior Portfolios
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Luxury Habitats
              </h2>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="break-inside-avoid bg-white border border-border-luxury shadow-sm overflow-hidden flex flex-col justify-between group"
                >
                  <AdaptiveImage
                    src={project.heroImage}
                    alt={project.title}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-accent mb-3 font-bold">
                        <span>{project.category}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-text-luxury mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-luxury line-clamp-3 leading-relaxed mb-4">
                        {project.subtitle}
                      </p>
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-6 inline-flex items-center justify-center py-3 bg-text-luxury hover:bg-accent text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      Explore Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Call to Action */}
        <section className="py-16 bg-accent text-white text-center">
          <div className="mx-auto max-w-[800px] px-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Design Your Dream Space?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/90">
              Meet our team at our Nagpur agency to explore custom samples, textures, and layouts.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-text-luxury text-bg-luxury font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-text-luxury transition-all duration-300"
              >
                Book Sample Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
