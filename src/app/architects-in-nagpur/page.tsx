import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import { PROJECTS_DATA } from "@/data/projectsData";
import { Metadata } from "next";
import ClientMap from "@/components/ClientMap";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Best Architects in Nagpur | Custom Home & Residential Construction - Buildnest",
  description: "Looking for the best architects in Nagpur? Buildnest offers house architecture, bungalow design, home interiors, and complete residential construction solutions in Nagpur.",
  path: "/architects-in-nagpur",
  keywords: [
    "architects in Nagpur",
    "best architects in Nagpur",
    "architect in Nagpur",
    "architecture firms in Nagpur",
    "interior designers in Nagpur",
    "architect and interior designer Nagpur",
    "residential construction Nagpur",
    "residential architects Nagpur",
    "bungalow architects Nagpur"
  ],
});

const FAQ_ITEMS = [
  {
    q: "How much do architects charge in Nagpur?",
    a: "Architectural fees in Nagpur depend on your project size. For house design, fees range from 5% to 8% of the total construction cost. At Buildnest, we offer transparent billing with fixed design fees or complete home building packages where house maps, structural engineering, and civil construction are bundled under one locked contract."
  },
  {
    q: "What is the average home construction cost in Nagpur?",
    a: "Standard house construction in Nagpur ranges between ₹1,800 to ₹2,500 per sq ft. Premium luxury bungalows with high-end structural finishes (like exposed concrete, Kamdhenu / Fortune ISI steel, Italian marble, and heat-proof glass) start from ₹3,500 per sq ft. Buildnest provides a legally backed Bill of Quantities (BOQ) with zero hidden cost increases."
  },
  {
    q: "Does Buildnest handle NMC, NIT and NMRDA building approvals in Nagpur?",
    a: "Yes. Buildnest handles the complete government approval process. This includes preparing official sanction drawings, securing NMC (Nagpur Municipal Corporation), NIT (Nagpur Improvement Trust), and NMRDA approvals, obtaining structural stability certificates, and coordinating building permits."
  },
  {
    q: "What is the difference between hiring an architect and a local civil contractor?",
    a: "A local civil contractor manages physical site labor, while an architect plans floor layouts, room ventilation, structural safety, lighting, and interior aesthetics. Buildnest combines both as a single-point design-build firm: we handle house architecture, interior design, and residential civil construction under one contract—guaranteeing your built house matches the 3D plans."
  },
  {
    q: "What house design is best suited for Nagpur's hot summer climate?",
    a: "Nagpur experiences extreme summer heat over 45°C. The best home designs feature summer cooling strategies, including wide shaded roof overhangs, central water courtyards for natural air cooling, double-glazed windows, and thermal wall insulation to keep indoor rooms comfortable without high AC bills."
  }
];

const LOCAL_SERVICES = [
  {
    title: "House Architecture & Vastu",
    desc: "Custom bungalows, duplex layouts, and family homes designed for space optimization, natural light, and summer cooling.",
    slug: "/villa-design"
  },
  {
    title: "Home Interior Design",
    desc: "Termite-proof teakwood furniture, Italian marble flooring, modular kitchens, and warm ceiling lighting.",
    slug: "/interior-design"
  },
  {
    title: "Complete Home Construction",
    desc: "Civil house construction using certified Kamdhenu & Fortune ISI Mark steel, UltraTech & Ambuja cement, and 50+ site quality audits.",
    slug: "/residential-construction"
  },
  {
    title: "Custom Bungalow Design",
    desc: "Spacious modern bungalows with central water courtyards, private gardens, and Vastu-compliant room layouts.",
    slug: "/villa-design"
  },
  {
    title: "Home Renovation & Additions",
    desc: "1st & 2nd floor vertical home extensions, structural retrofitting, and kitchen/bath remodeling.",
    slug: "/services"
  },
  {
    title: "Structural Audits & PMC",
    desc: "Independent engineering oversight, cost audits (BOQ vetting), and non-destructive quality testing.",
    slug: "/services"
  }
];

export default function ArchitectsInNagpurPage() {
  // Filter Nagpur projects to establish local relevance
  const nagpurProjects = Object.values(PROJECTS_DATA).filter((project) =>
    project.location.toLowerCase().includes("nagpur")
  );

  // Generate schemas
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Architect",
    "@id": "https://buildnestnagpur.com/architects-in-nagpur/#local-profile",
    "name": "Buildnest Architects Nagpur",
    "image": "https://buildnestnagpur.com/images/hero_bg.webp",
    "url": "https://buildnestnagpur.com/architects-in-nagpur",
    "telephone": "+919424708016",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada",
      "addressLocality": "Nagpur",
      "addressRegion": "Maharashtra",
      "postalCode": "440015",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 21.1009,
      "longitude": 79.0684
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Nagpur"
    },
    "knowsAbout": [
      "Architecture in Nagpur",
      "Residential Architects in Nagpur",
      "Interior Designers in Nagpur",
      "Residential House Construction Nagpur",
      "Custom Villa Architecture"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Navbar />

      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] pb-16 sm:pb-20">
        {/* Local Landing Hero Section */}
        <section className="relative py-10 sm:py-14 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <div className="absolute inset-0 blueprint-grid opacity-[0.08]" />
            <div className="absolute -top-30 right-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 left-10 w-[450px] h-[450px] bg-accent/25 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 text-accent font-mono text-xs uppercase tracking-[0.25em]">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                Nagpur Agency Portfolio & Services
              </div>

              <h1 className="text-[clamp(2rem,4.5vw,4rem)] font-extrabold tracking-tight leading-[1.05] text-white">
                Architects in Nagpur — Buildnest
              </h1>

              <p className="text-lg sm:text-xl text-bg-luxury/90 font-medium max-w-3xl leading-relaxed">
                Buildnest is a premier residential design-build firm in Nagpur offering custom architectural design, luxury interiors, and complete home construction. We build structurally resilient, climate-adaptive residences tailored to Nagpur's environment.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/contact"
                  className="px-7 py-4 bg-accent text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-text-luxury transition-all duration-300"
                >
                  Start Your Design Consultation
                </Link>
                <Link
                  href="#projects"
                  className="px-7 py-4 bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-widest hover:bg-white/25 transition-all duration-300"
                >
                  View Nagpur Projects
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Value Proposition */}
        <section className="section-shell border-b border-border-luxury/50">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-mono tracking-widest uppercase text-accent font-bold">
                  Custom Quality Commitment
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                  Crafting Timeless Structures Engineered for Nagpur.
                </h2>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  Nagpur's extreme climate requires architecture that goes beyond aesthetics. At Buildnest, we align passive cooling principles, solar path orientation, and structural engineering to design and construct family homes, luxury villas, and bungalows that remain comfortable and robust.
                </p>
                <p className="text-muted-luxury text-base sm:text-lg leading-relaxed">
                  Our unified single-contract workflow eliminates the disconnect between architects and contractors. By managing structural drafting, municipal NMC/NIT/NMRDA approvals, interior joinery manufacturing, and concrete pours in-house, we secure millimeter accuracy.
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {LOCAL_SERVICES.map((serv, index) => (
                  <Link
                    key={serv.title}
                    href={serv.slug}
                    className="p-6 bg-white border border-border-luxury hover:border-accent transition-all duration-300 group hover:shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-mono text-accent block mb-2">
                        0{index + 1} // Service
                      </span>
                      <h3 className="text-lg font-bold text-text-luxury group-hover:text-accent transition-colors">
                        {serv.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-luxury leading-relaxed">
                        {serv.desc}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase font-bold text-text-luxury group-hover:translate-x-1.5 transition-transform duration-300">
                      Learn More →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Real Nagpur Projects Showcase */}
        <section id="projects" className="section-shell bg-text-luxury text-bg-luxury border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Local Commissions
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Projects in Nagpur
              </h2>
              <p className="mt-4 text-bg-luxury/70 text-base sm:text-lg">
                Explore real case studies of custom family homes, bungalows, and luxury residences constructed by Buildnest across premium areas of Nagpur.
              </p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {nagpurProjects.map((project) => (
                <div
                  key={project.id}
                  className="break-inside-avoid bg-white/[0.03] border border-white/10 hover:border-accent transition-all duration-300 overflow-hidden flex flex-col justify-between group"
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
                      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-sm text-bg-luxury/70 line-clamp-3 leading-relaxed mb-4">
                        {project.subtitle}
                      </p>
                      <div className="border-t border-white/5 pt-4 mt-4 grid grid-cols-2 gap-4 text-xs font-mono">
                        <div>
                          <span className="text-white/40 block">Location:</span>
                          <span className="text-white font-medium">{project.location}</span>
                        </div>
                        <div>
                          <span className="text-white/40 block">Area:</span>
                          <span className="text-white font-medium">{project.area}</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-6 inline-flex items-center justify-center py-3 bg-white/10 hover:bg-accent text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      Explore Case Study →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Testimonials Section */}
        <section className="section-shell border-b border-border-luxury/50">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="max-w-3xl mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Client Experiences
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                What Nagpur Builds with Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white border border-border-luxury shadow-sm flex flex-col justify-between">
                <p className="text-lg text-text-luxury italic font-medium leading-relaxed">
                  "Buildnest designed and executed the complete construction of our multi-generational residential villa in Ramteke Nagar, Nagpur. Their attention to structural stability, thermal insulation during Nagpur summers, and premium woodwork detailing was exceptional. Highly recommended for custom homes."
                </p>
                <div className="mt-8 pt-6 border-t border-border-luxury flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-text-luxury">Dr. Sharma & Family</h4>
                    <p className="text-xs font-mono text-muted-luxury">Custom Residence Owner, Ramteke Nagar</p>
                  </div>
                  <span className="text-accent text-4xl font-serif">“</span>
                </div>
              </div>

              <div className="p-8 bg-white border border-border-luxury shadow-sm flex flex-col justify-between">
                <p className="text-lg text-text-luxury italic font-medium leading-relaxed">
                  "We commissioned Buildnest for both the architectural facade design and complete construction of our contemporary villa in Ramdaspeth, Nagpur. Their execution was seamless. The climate-adaptive double-glazed glass features have significantly reduced our summer cooling bills."
                </p>
                <div className="mt-8 pt-6 border-t border-border-luxury flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-text-luxury">Dr. Rajesh Khandelwal</h4>
                    <p className="text-xs font-mono text-muted-luxury">Homeowner, Ramdaspeth, Nagpur</p>
                  </div>
                  <span className="text-accent text-4xl font-serif">“</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local SEO Nagpur FAQ Section */}
        <section className="section-shell bg-bg-luxury border-b border-border-luxury/50">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-10">
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-3 font-bold">
                Local Resources
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Nagpur Architecture FAQ
              </h2>
              <p className="mt-4 text-muted-luxury text-base sm:text-lg max-w-2xl mx-auto">
                Practical answers regarding building permissions, home construction costs, and architectural timelines in Nagpur.
              </p>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-border-luxury p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer"
                >
                  <summary className="flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-text-luxury group-open:text-accent transition-colors">
                    <span>{item.q}</span>
                    <span className="transition-transform duration-300 group-open:rotate-180 text-accent font-mono">
                      ↓
                    </span>
                  </summary>
                  <p className="mt-4 text-sm sm:text-base text-muted-luxury leading-relaxed border-t border-border-luxury/50 pt-4 cursor-default">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Agency Coordinates & Contact Section */}
        <section className="section-shell">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-mono text-accent uppercase tracking-widest font-bold block">
                  Agency Coordinates
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Visit Our Nagpur Design HQ.
                </h2>
                <p className="text-muted-luxury leading-relaxed text-base sm:text-lg">
                  Ready to draft your future space? Visit our agency in Nagpur for a complete design briefing. We are located at Manish Nagar near Somalwada.
                </p>

                <div className="border-t border-border-luxury/60 pt-6 space-y-4 text-sm font-mono">
                  <div>
                    <span className="text-muted-luxury block">Phone Contact:</span>
                    <a href="tel:+919424708016" className="text-text-luxury font-bold hover:text-accent">
                      +91 94247 08016
                    </a>
                  </div>
                  <div>
                    <span className="text-muted-luxury block">Office Address:</span>
                    <span className="text-text-luxury font-bold">
                      Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada, Nagpur – 440015
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-luxury block">Business Hours:</span>
                    <span className="text-text-luxury font-bold">
                      Mon - Sat: 9:00 AM - 9:00 PM (Sunday Closed)
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ClientMap variant="light" className="w-full shadow-lg" mapHeightClass="h-[300px] sm:h-[400px]" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
