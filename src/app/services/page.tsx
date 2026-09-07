"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TiltCard3D from "@/components/TiltCard3D";

interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  deliverables: string[];
  processSteps: { step: string; title: string; text: string }[];
}

const SERVICES_LIST: ServiceDetail[] = [
  {
    id: "architecture",
    title: "House Architecture & Vastu",
    subtitle: "Custom 2D floor plans, 3D elevations & Vastu layouts.",
    description:
      "We design custom family homes, luxury bungalows, and duplexes tailored to Nagpur's weather. We combine Vastu compliance, natural air ventilation, and smart space planning so your home stays bright and cool.",
    image: "/images/tiles/p1.webp",
    deliverables: [
      "Photorealistic 3D Exterior Elevation Renders",
      "Vastu-Compliant 2D Floor Plan Layouts",
      "Licensed Structural Engineering Drawings",
      "Official NMC / NIT / MRDA Municipal Sanction Blueprints",
      "Summer-Cooling & Natural Air Flow Planning",
    ],
    processSteps: [
      { step: "01", title: "Plot & Sun Direction Check", text: "Analyzing your plot direction, Vastu, and sun angles." },
      { step: "02", title: "2D & 3D House Layouts", text: "Creating 2D floor plans and 3D elevation designs before work starts." },
      { step: "03", title: "Structural & Engineering Maps", text: "Creating millimeter-accurate steel and plumbing blueprints." },
    ],
  },
  {
    id: "construction",
    title: "Complete Home Construction",
    subtitle: "Foundation to key handover with Kamdhenu / Fortune ISI Mark steel & UltraTech / Ambuja cement.",
    description:
      "Buildnest manages your complete home construction from excavation to key handover. We operate under a single contract with fixed pricing, written completion dates, and certified Kamdhenu / Fortune ISI Mark steel & UltraTech / Ambuja cement quality.",
    image: "/images/tiles/p3.webp",
    deliverables: [
      "Heavy Foundation & ISI Mark Steel Structural Execution",
      "Clay Brickwork, Plastering & 14-Day Water Retention Check (2-3 Days Bathrooms)",
      "UltraTech & Ambuja Cement Concrete Pours with Lab Test Reports",
      "Concealed Astral Plumbing & Polycab Electrical Setup",
      "Weekly WhatsApp Photo Digests & 24/7 Live CCTV",
    ],
    processSteps: [
      { step: "01", title: "Excavation & Foundation", text: "Precision footings, soil testing, and anti-termite treatment." },
      { step: "02", title: "Columns & Concrete Pours", text: "Casting RCC columns and roof slabs with lab-tested concrete." },
      { step: "03", title: "Finishing & Key Handover", text: "Plastering, 14-day slab & 2-3 day bathroom water retention tests (Zero Dampage & Seepage), final audit, and key handover." },
    ],
  },
  {
    id: "interiors",
    title: "Home Interior Design & Woodwork",
    subtitle: "Termite-proof teakwood, Italian marble & warm lighting.",
    description:
      "Transforming bare brick rooms into beautiful, comfortable living spaces. We specialize in Italian marble flooring, termite-proof modular kitchens, custom teakwood wardrobes, and warm ceiling lights.",
    image: "/images/tiles/p4.webp",
    deliverables: [
      "Termite-Proof Teakwood & Veneer Furniture",
      "Italian Marble Flooring Selection & Mirror Polishing",
      "Warm Concealed Ceiling LED Strip Lighting",
      "Sound-Proof Wall Paneling & Teak Wood Cladding",
      "Custom Sofas, Curtains & Modular Kitchen Fitments",
    ],
    processSteps: [
      { step: "01", title: "Material & Sample Selection", text: "Select real wood, marble, tile, and fabric samples at our agency." },
      { step: "02", title: "Factory Woodwork Cutting", text: "Modular kitchen and wardrobe panels precision-cut in factory workshops." },
      { step: "03", title: "Clean Home Installation", text: "Dust-free on-site assembly of wardrobes, marble, and lighting." },
    ],
  },
  {
    id: "consultancy",
    title: "Site Supervision & Quality Audits",
    subtitle: "Independent structural checking & material bill verification.",
    description:
      "If you already have a contractor, Buildnest provides third-party quality supervision, store bill verification, structural safety certificates, and budget optimization.",
    image: "/images/tiles/p5.webp",
    deliverables: [
      "BOQ Cost Auditing to Prevent Contractor Overcharging",
      "Structural Stability Certificates by Licensed Engineers",
      "On-Site Concrete Strength & Steel Quality Testing",
      "Contractor Invoice Verification Before Payment",
    ],
    processSteps: [
      { step: "01", title: "Design & Cost Audit", text: "Reviewing blueprints to eliminate material wastage." },
      { step: "02", title: "On-Site Quality Audits", text: "Unannounced site inspections for steel rebar & concrete slump." },
      { step: "03", title: "Safety Certification", text: "Issuing formal structural stability & safety reports." },
    ],
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string>("architecture");

  const currentService = SERVICES_LIST.find((s) => s.id === selectedService) || SERVICES_LIST[0];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-28 pb-20">
        
        {/* Redesigned Hero Section - CAD Blueprint Capabilities Header */}
        <section className="relative py-12 lg:py-16 bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
          {/* Enhanced Background Layer */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
            <div className="absolute inset-0 blueprint-grid opacity-[0.1] animate-pulse-slow" />
            
            {/* Ambient Spotlights */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-30 right-10 w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl [transform:translateZ(0)]"
            />
            <motion.div
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.4, 0.25] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-20 left-10 w-[450px] h-[450px] bg-accent/30 rounded-full blur-3xl [transform:translateZ(0)]"
            />

            {/* Horizontal Laser Scanning Line */}
            <motion.div
              animate={{ y: ["0%", "100%", "0%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-80"
            />

            {/* Floating Structural Drafting Compass Arc */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
              className="absolute right-[5%] top-[8%] w-[320px] h-[320px] rounded-full border border-dashed border-primary/30 flex items-center justify-center hidden lg:flex"
            >
              <div className="w-[200px] h-[200px] border border-accent/30 rotate-45 flex items-center justify-center">
                <div className="w-[100px] h-[100px] rounded-full border border-white/20" />
              </div>
            </motion.div>
          </div>

          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16 relative z-10">
            <div className="max-w-4xl space-y-5">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-accent font-mono text-xs uppercase tracking-[0.2em]">
                <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                House Design & Construction Services // 02
              </div>

              <h1 className="section-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white">
                Complete Home Building. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-primary">
                  Fixed Budget Guarantee.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-bg-luxury font-medium max-w-2xl leading-relaxed">
                From initial 2D Vastu floor plans to complete house construction and home interiors, Buildnest handles your entire build under one fixed contract in Nagpur.
              </p>
            </div>

            {/* Floating 4-Pillar Capability Grid Embedded in Hero */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES_LIST.map((srv, idx) => (
                <button
                  key={srv.id}
                  onClick={() => {
                    setSelectedService(srv.id);
                    const el = document.getElementById("services-detail-grid");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`p-6 text-left border transition-all duration-300 group ${
                    selectedService === srv.id
                      ? "bg-accent text-white border-accent shadow-xl scale-[1.02]"
                      : "bg-white/10 text-white border-white/20 hover:border-accent hover:bg-white/20"
                  }`}
                >
                  <span className={`text-xs font-mono tracking-widest uppercase block mb-2 font-bold ${
                    selectedService === srv.id ? "text-white" : "text-accent"
                  }`}>
                    0{idx + 1} // Service
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{srv.title}</h3>
                  <p className={`mt-2 text-sm font-medium line-clamp-2 ${
                    selectedService === srv.id ? "text-white" : "text-bg-luxury"
                  }`}>
                    {srv.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold text-accent group-hover:text-white transition-colors">
                    View Service Details →
                  </span>
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* Interactive Services Breakdown */}
        <section id="services-detail-grid" className="py-10 sm:py-14">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            
            {/* Service Selection Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {SERVICES_LIST.map((srv) => (
                <TiltCard3D key={srv.id} maxTilt={6} className="h-full">
                  <button
                    onClick={() => setSelectedService(srv.id)}
                    className={`w-full h-full p-6 text-left border rounded-2xl transition-all duration-300 preserve-3d ${
                      selectedService === srv.id
                        ? "bg-text-luxury text-bg-luxury border-text-luxury shadow-3d-md specular-border-dark"
                        : "bg-white text-text-luxury border-border-luxury hover:border-accent shadow-3d-sm specular-border"
                    }`}
                  >
                    <span className={`text-xs font-mono tracking-widest uppercase block mb-2 font-bold translate-z-10 ${
                      selectedService === srv.id ? "text-accent" : "text-text-luxury"
                    }`}>
                      0{SERVICES_LIST.findIndex((s) => s.id === srv.id) + 1} // Service
                    </span>
                    <h3 className="text-lg font-bold leading-snug line-clamp-2 translate-z-20">{srv.title}</h3>
                  </button>
                </TiltCard3D>
              ))}
            </div>

            {/* Active Service Showcase */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left Column: Image & Feature Deliverables */}
                <div className="lg:col-span-5 space-y-6">
                  <TiltCard3D maxTilt={5}>
                    <div className="relative aspect-[4/3] bg-text-luxury border border-border-luxury rounded-2xl overflow-hidden shadow-3d-md specular-border">
                      <Image
                        src={currentService.image}
                        alt={currentService.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </TiltCard3D>

                  <TiltCard3D maxTilt={5}>
                    <div className="p-8 bg-white border border-border-luxury rounded-2xl shadow-3d-sm specular-border preserve-3d">
                      <h4 className="text-sm font-bold tracking-[0.2em] text-accent uppercase mb-4 translate-z-10">
                        Key Deliverables Included
                      </h4>
                      <ul className="space-y-3 translate-z-20">
                        {currentService.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm font-bold text-text-luxury">
                            <span className="text-accent font-bold">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard3D>
                </div>

                {/* Right Column: Narrative, Subtitle & Step-by-Step Workflow */}
                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <span className="text-xs font-mono text-accent uppercase tracking-widest block mb-2 font-bold">
                      Service Overview
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-text-luxury">
                      {currentService.title}
                    </h2>
                    <p className="mt-3 text-lg text-accent font-bold italic">
                      “{currentService.subtitle}”
                    </p>
                    <p className="mt-4 text-lg text-text-luxury leading-relaxed font-medium">
                      {currentService.description}
                    </p>
                  </div>

                  {/* Execution Process Steps */}
                  <div className="pt-6 border-t border-border-luxury">
                    <h3 className="text-base font-extrabold uppercase tracking-wider text-text-luxury mb-4">
                      Execution Workflow
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {currentService.processSteps.map((step) => (
                        <div key={step.step} className="p-5 bg-white border border-border-luxury">
                          <span className="block text-3xl font-extrabold text-accent font-mono mb-2">
                            {step.step}
                          </span>
                          <h4 className="text-base font-bold text-text-luxury mb-2">{step.title}</h4>
                          <p className="text-sm font-medium text-text-luxury leading-relaxed">{step.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Consultation CTA Link */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                    <Link
                      href="/contact"
                      className="w-full sm:w-auto px-8 py-4 bg-text-luxury text-bg-luxury font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300 text-center"
                    >
                      Book A Consultation for {currentService.title.split(" ")[0]}
                    </Link>
                    <Link
                      href="/projects"
                      className="w-full sm:w-auto px-8 py-4 border border-border-luxury text-text-luxury font-bold text-xs uppercase tracking-widest hover:border-text-luxury transition-all duration-300 text-center"
                    >
                      View Related Projects
                    </Link>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </section>

        {/* Why Choose Buildnest Grid */}
        <section className="py-12 bg-text-luxury text-bg-luxury">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">
                Our Guarantee
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight font-heading text-white">
                The Buildnest Quality Standard
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border border-white/20 bg-white/10">
                <span className="text-3xl font-bold text-accent font-mono block mb-3">01.</span>
                <h3 className="text-xl font-bold mb-3 text-white">Transparent Fixed-Price BOQ</h3>
                <p className="text-sm text-bg-luxury leading-relaxed font-medium">
                  No hidden costs or budget inflations. Detailed itemized bill of quantities provided prior to construction initiation.
                </p>
              </div>

              <div className="p-8 border border-white/20 bg-white/10">
                <span className="text-3xl font-bold text-accent font-mono block mb-3">02.</span>
                <h3 className="text-xl font-bold mb-3 text-white">Certified Lab Testing</h3>
                <p className="text-sm text-bg-luxury leading-relaxed font-medium">
                  Every batch of cement, TMT steel, and sand undergoes rigorous lab testing to ensure structural safety and longevity.
                </p>
              </div>

              <div className="p-8 border border-white/20 bg-white/10">
                <span className="text-3xl font-bold text-accent font-mono block mb-3">03.</span>
                <h3 className="text-xl font-bold mb-3 text-white">Single-Point Responsibility</h3>
                <p className="text-sm text-bg-luxury leading-relaxed font-medium">
                  Zero coordination hassle. One dedicated project manager handles architects, structural engineers, vendors, and labor teams.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
