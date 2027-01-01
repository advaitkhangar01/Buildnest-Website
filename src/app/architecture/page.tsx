import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { PROJECTS_DATA } from "@/data/projectsData";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Architectural Design & Masterplanning in Nagpur | Buildnest",
  description: "Buildnest offers premium architectural design, 3D elevation renders, structural calculations, and municipal sanction drawings in Nagpur. Crafting timeless spaces.",
  path: "/architecture",
  keywords: [
    "architects in Nagpur",
    "architecture firms in Nagpur",
    "residential architects Nagpur",
    "bungalow architects Nagpur",
    "building planning Nagpur",
    "3d elevation Nagpur"
  ],
});

const DELIVERABLES = [
  "Photorealistic 3D Exterior Elevation Renders",
  "Vastu-Compliant 2D Floor Plan Layouts",
  "Licensed Structural Engineering & Rebar Drawings",
  "Official NMC / NIT / NMRDA Municipal Sanction Blueprints",
  "Summer-Cooling & Natural Air Flow Planning"
];

const PROCESS_STEPS = [
  { step: "01", title: "Plot & Sun Direction Check", text: "Checking your plot dimensions, Vastu directions, and sun angles to plan cool, bright rooms." },
  { step: "02", title: "2D & 3D House Layouts", text: "Creating easy-to-understand 2D floor plans and 3D elevation designs before work starts." },
  { step: "03", title: "Structural & Engineering Maps", text: "Creating millimeter-accurate structural steel and plumbing drawings for zero site mistakes." }
];

const CORE_DISCIPLINES = [
  {
    id: "architectural-design",
    label: "Discipline // 01",
    title: "Architectural Design",
    image: "/images/services/architecture.webp",
    alt: "Modern residential architectural design with cantilevered concrete slabs and natural daylighting",
    description:
      "Site-responsive residential planning that balances spatial flow, natural cross-ventilation, and climate-ready shading for Nagpur's extreme summers.",
  },
  {
    id: "3d-elevation",
    label: "Discipline // 02",
    title: "3D Elevation",
    image: "/images/tiles/p1.webp",
    alt: "Photorealistic 3D exterior elevation render of a modern multi-storey residence",
    description:
      "Photorealistic 3D exterior elevation renders showing facade massing, cladding textures, balcony railings, and evening lighting before construction begins.",
  },
  {
    id: "structural-design",
    label: "Discipline // 03",
    title: "Structural Design",
    image: "/images/services/construction.webp",
    alt: "Reinforced concrete column, steel reinforcement bars, and structural steel framing on site",
    description:
      "Engineered RCC foundations, column grids, steel reinforcement detailing, and load-tested structural drawings designed for long-term safety.",
  },
];

const SPECIALIZED_DISCIPLINES = [
  {
    id: "landscape-construction",
    tag: "Outdoor & Site Integration",
    title: "Landscape Construction",
    description:
      "Thoughtful outdoor site planning and hardscape-softscape execution that extends your living space into shaded courtyards, gardens, and terrace retreats.",
    scope: [
      "Perimeter boundary walls, planters, and entrance driveway paving",
      "Open-to-sky courtyard gardens, lawn grading, and water-feature civil work",
      "Terrace pergola seating, natural stone pathways, and exterior lighting",
      "Monsoon-ready slope grading and terrace/yard stormwater drainage",
    ],
    benefits: [
      "Lowers ambient heat around living rooms and ground-floor verandas",
      "Prevents monsoon waterlogging with engineered surface drainage",
      "Creates private, usable outdoor spaces for multi-generational families",
    ],
  },
  {
    id: "vastu-shastra-construction",
    tag: "Traditional Spatial Harmony",
    title: "Vastu Shastra Construction",
    description:
      "Practical Vastu Shastra alignment integrated directly into 2D floor plans and structural layouts—respecting cardinal directions without sacrificing room proportions or daylight.",
    scope: [
      "Plot orientation analysis and cardinal direction zoning",
      "Vastu-aligned main entrance, foyer, and living room positioning",
      "Dedicated zoning for kitchen, master bedroom, staircase, and mandir/puja space",
      "Overhead tank, underground sump, and drainage direction planning",
    ],
    benefits: [
      "Aligns traditional family preferences with sound structural engineering",
      "Maintains natural cross-ventilation and daylight across all rooms",
      "Prevents costly mid-construction or post-handover layout changes",
    ],
  },
  {
    id: "green-building-leed-design",
    tag: "Licensed Sustainable Architecture",
    title: "Green Building & LEED Design",
    description:
      "Licensed green building and LEED-compliant architectural design tailored for Nagpur's 45°C+ summer climate—combining passive cooling, energy efficiency, and sustainable material selection.",
    scope: [
      "LEED-compliant passive solar orientation, deep roof overhangs, and shaded balconies",
      "Cross-ventilation shafts, open courtyards, and high-thermal-mass AAC block masonry",
      "Rooftop solar-ready electrical conduits and energy-efficient LED lighting layouts",
      "Water-conserving plumbing fixtures and terrace rainwater harvesting provisions",
    ],
    benefits: [
      "Reduces daytime indoor heat gain and reliance on mechanical air conditioning",
      "Supports lower long-term household electricity and water consumption",
      "Delivers certified, naturally ventilated, healthier living spaces for year-round comfort",
    ],
  },
];

export default function ArchitectureServicePage() {
  // Filter for architectural/residential projects
  const relatedProjects = Object.values(PROJECTS_DATA).filter((project) =>
    project.categoryTag === "bungalow" || project.categoryTag === "residential"
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Architectural Design & Masterplanning",
    "provider": {
      "@type": "Architect",
      "name": "Buildnest",
      "url": "https://buildnestnagpur.com"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Nagpur"
    },
    "description": "Custom elevations, spatial intelligence & structural harmony in Nagpur. We combine passive solar design, natural light, and structural innovation."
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
                Service Spectrum // 01
              </span>
              <h1 className="text-[clamp(2rem,4.5vw,4rem)] font-extrabold tracking-tight leading-[1.02] text-white">
                House Architecture <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                  & Vastu Planning.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-bg-luxury/90 font-medium max-w-2xl leading-relaxed">
                Custom 2D floor plans, 3D elevations, Vastu alignment, and NMC/NIT/NMRDA sanction drawings engineered for Nagpur's hot climate.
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
                  Design Approach
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Homes Designed for Comfort, Light & Natural Air.
                </h2>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  Our house design focuses on natural air circulation, Vastu compliance, and summer heat protection. Rather than copying generic floor plans, we study your plot direction, wind patterns, and family space needs. In Nagpur, where summer heat crosses 45°C, we incorporate shaded balconies, roof overhangs, and water courtyards to reduce reliance on air conditioning.
                </p>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  We create complete 3D digital models before construction starts so you see every room, window, and wall elevation. This level of planning prevents costly adjustments on site and guarantees that what you approve is exactly what gets built.
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-border-luxury p-8 shadow-sm h-fit">
                <h3 className="text-lg font-bold mb-6 font-mono border-b border-border-luxury pb-3 text-text-luxury">
                  SERVICE DELIVERABLES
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

        {/* Section 1B: Core Design & Engineering Disciplines */}
        <section className="section-shell border-b border-border-luxury/50 bg-white">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Core Capabilities
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-text-luxury">
                Architectural, 3D Elevation &amp; Structural Design
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {CORE_DISCIPLINES.map((discipline) => (
                <div
                  key={discipline.id}
                  id={discipline.id}
                  className="scroll-mt-32 bg-bg-luxury border border-border-luxury overflow-hidden flex flex-col group shadow-sm"
                >
                  <AdaptiveImage
                    src={discipline.image}
                    alt={discipline.alt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-mono text-accent uppercase tracking-widest font-bold block mb-2">
                        {discipline.label}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-text-luxury mb-2">
                        {discipline.title}
                      </h3>
                      <p className="text-sm text-muted-luxury leading-relaxed">
                        {discipline.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 1C: Specialized Architecture & Construction Disciplines */}
        <section className="section-shell border-b border-border-luxury/50">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Specialized Planning
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-text-luxury">
                Landscape, Vastu Shastra &amp; Green Building Design
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {SPECIALIZED_DISCIPLINES.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-32 bg-white border border-border-luxury p-8 shadow-sm flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <span className="text-xs font-mono text-accent uppercase tracking-widest font-bold block">
                      {item.tag}
                    </span>
                    <h3 className="text-2xl font-extrabold text-text-luxury tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-luxury leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-5 pt-4 border-t border-border-luxury/70">
                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-text-luxury mb-3">
                        Scope of Work
                      </h4>
                      <ul className="space-y-2.5">
                        {item.scope.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-text-luxury">
                            <span className="text-accent font-bold shrink-0 mt-0.5">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-text-luxury mb-3">
                        Key Benefits
                      </h4>
                      <ul className="space-y-2.5">
                        {item.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-luxury">
                            <span className="text-primary font-bold shrink-0 mt-0.5">◆</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Three-Step Process */}
        <section className="section-shell bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-2xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                BIM Workflow
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Our Design Process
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

        {/* Section 3: Related Work */}
        <section className="section-shell">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Case Studies
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Architectural Commissions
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
                      Explore Project →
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
              Ready to Design Your Structural Masterpiece?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/90">
              Let's map your vision with technical precision. Partner with the most innovative architects in Nagpur.
            </p>
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-text-luxury text-bg-luxury font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-text-luxury transition-all duration-300"
              >
                Schedule Site Briefing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
