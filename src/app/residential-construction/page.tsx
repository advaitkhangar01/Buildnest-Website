import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { PROJECTS_DATA } from "@/data/projectsData";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Residential Home Construction in Nagpur | Buildnest",
  description: "Buildnest provides complete residential house and bungalow construction in Nagpur. Certified Kamdhenu & Fortune ISI Mark steel, UltraTech & Ambuja cement, 100% fixed-price contract, and on-time possession.",
  path: "/residential-construction",
  keywords: [
    "residential construction Nagpur",
    "home construction company in Nagpur",
    "house builders Nagpur",
    "bungalow construction Nagpur",
    "civil contractor in Nagpur",
    "building contractor Nagpur"
  ],
});

const DELIVERABLES = [
  "Heavy Foundation & ISI Mark Steel Reinforcement Construction",
  "Clay Brickwork, Smooth Plastering & 14-Day Slab Water Retention Check",
  "UltraTech & Ambuja Cement Concrete Pours with Lab Strength Test Reports",
  "Concealed Astral Plumbing & Polycab Electrical Cable Laying",
  "Weekly WhatsApp Photo Digests & 24/7 Live Site CCTV Access"
];

const PROCESS_STEPS = [
  { step: "01", title: "Excavation & Foundation", text: "Soil testing, deep footings, and anti-termite foundation chemical treatment." },
  { step: "02", title: "Columns & Concrete Pours", text: "Precision casting of RCC columns and roof slabs using Kamdhenu / Fortune ISI Mark steel and UltraTech / Ambuja cement." },
  { step: "03", title: "Finishing & Key Handover", text: "Plumbing, plastering, 14-day slab & 2-3 day bathroom water retention checks, final 50-point audit, and key handover." }
];

export default function ResidentialConstructionPage() {
  // Filter for projects containing residential construction elements
  const relatedProjects = Object.values(PROJECTS_DATA).filter((project) =>
    project.categoryTag === "residential" || project.categoryTag === "bungalow" || project.services.includes("Civil Construction")
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Residential Home Construction",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Buildnest",
      "url": "https://buildnestnagpur.com"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Nagpur"
    },
    "description": "Buildnest manages your complete home construction journey from excavation to final paint coat. We operate under a single point of accountability with transparent BOQ pricing in Nagpur."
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
                Residential Services // 02
              </span>
              <h1 className="text-[clamp(2rem,4.5vw,4rem)] font-extrabold tracking-tight leading-[1.02] text-white">
                Complete Home <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                  Construction.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-bg-luxury/90 font-medium max-w-2xl leading-relaxed">
                Complete house and bungalow construction under one fixed contract, written possession timeline, and 100% material transparency.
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
                  Single Point Responsibility
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Fixed Price Agreement & Written Possession Date.
                </h2>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  The biggest worry in home building is contractor delays and budget escalations halfway through. Buildnest eliminates this completely. We act as your single point of responsibility, offering a locked budget contract where cement and steel price increases are absorbed by us—you pay zero extra rupees.
                </p>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  We use certified materials: Kamdhenu &amp; Fortune ISI Mark steel, UltraTech &amp; Ambuja 53-grade cement, Astral pipes, and Polycab wires. We perform 14-day slab and 2-3 day bathroom water retention checks, along with 28-day concrete strength tests to guarantee zero dampage &amp; seepage or cracks. You receive weekly photo digests and live site CCTV access directly on your phone.
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-border-luxury p-8 shadow-sm h-fit">
                <h3 className="text-lg font-bold mb-6 font-mono border-b border-border-luxury pb-3 text-text-luxury">
                  CONSTRUCTION SCOPE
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
        </section>

        {/* Section 2: Process */}
        <section className="section-shell bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Site Operations
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Construction Phases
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

        {/* Section 3: Related Projects */}
        <section className="section-shell">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Home Portfolios
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Executed Residences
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
                      View Case Study →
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
              Ready to Build Your Home?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/90">
              Get an accurate, detailed Bill of Quantities (BOQ) for your land in Nagpur. Talk to our engineering leads today.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-text-luxury text-bg-luxury font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-text-luxury transition-all duration-300"
              >
                Request Construction Quote
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
