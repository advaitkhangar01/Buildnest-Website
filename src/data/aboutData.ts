export interface AboutMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AboutPillar {
  num: string;
  title: string;
  description: string;
  highlight: string;
}

export interface TimelineMilestone {
  year: string;
  phase: string;
  title: string;
  description: string;
}

export interface TeamSlot {
  slotCode: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  placeholderCaption: string;
}

export interface ComparisonItem {
  criterion: string;
  traditional: string;
  buildnest: string;
}

export interface StudioMoment {
  slotCode: string;
  title: string;
  tag: string;
  caption: string;
  description: string;
}

export interface MaterialPartner {
  category: string;
  brands: string;
}

export const ABOUT_METRICS: AboutMetric[] = [
  {
    value: "15+",
    label: "Years in Nagpur",
    detail: "Residential architecture & civil mastery since 2012",
  },
  {
    value: "150+",
    label: "Homes Delivered",
    detail: "Family residences, duplexes & luxury bungalows",
  },
  {
    value: "100%",
    label: "Fixed-Price BOQ",
    detail: "Written locked contract with zero hidden escalations",
  },
  {
    value: "10-Yr",
    label: "Structural Warranty",
    detail: "Backed by 50+ stage-wise quality inspections",
  },
];

export const STUDIO_MOMENTS: StudioMoment[] = [
  {
    slotCode: "IMG-03",
    title: "Architecture & 3D Planning Studio",
    tag: "Design Desk",
    caption: "Wide shot of architects reviewing CAD floor plans, Vastu grids, and 3D renders.",
    description:
      "Every home starts as a climate-responsive, Vastu-aligned plan refined in 3D before a single brick is laid.",
  },
  {
    slotCode: "IMG-04",
    title: "On-Site Civil Engineering",
    tag: "Execution",
    caption: "Site engineers checking steel rebar spacing, shuttering, and concrete cube curing.",
    description:
      "Dedicated supervisors verify column alignment, cover blocks, and 14-day roof waterproofing audits on site.",
  },
  {
    slotCode: "IMG-05",
    title: "Material & Finish Library",
    tag: "Interiors",
    caption: "Close-up of Italian marble samples, teakwood swatches, laminates, and lighting profiles.",
    description:
      "Homeowners touch and approve every tile, stone, veneer, and hardware piece together inside our Somalwada studio.",
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    num: "01",
    title: "Strong Foundation Guarantee",
    highlight: "50+ Year Structural Integrity",
    description:
      "Every house plan undergoes structural engineering checks using certified ISI Mark Fe-550 steel (Kamdhenu, Fortune) and UltraTech / Ambuja cement, verified with 7, 14, and 28-day concrete cube lab tests.",
  },
  {
    num: "02",
    title: "Summer-Cool Home Design",
    highlight: "Up to 30% Lower AC Load",
    description:
      "Purpose-built for Nagpur's harsh summers through smart room orientation, deep window shading, cross-ventilation corridors, and reflective roof treatments that keep interiors naturally cool.",
  },
  {
    num: "03",
    title: "Top Wood & Marble Craft",
    highlight: "Master Artisans & Direct Sourcing",
    description:
      "We collaborate directly with seasoned stonemasons, Italian marble fitters, and termite-proof teak and BWR-grade plywood specialists to deliver finishes that age gracefully.",
  },
  {
    num: "04",
    title: "100% Fixed Budget Contract",
    highlight: "Single-Point Responsibility",
    description:
      "From NMC/NIT/NMRDA municipal sanction drawings to ready-to-move key handover, one locked contract protects your family from surprise rate hikes and fragmented contractor blame.",
  },
];

export const MODEL_COMPARISON: ComparisonItem[] = [
  {
    criterion: "Budget Certainty",
    traditional: "Open-ended estimates; frequent mid-project price hikes",
    buildnest: "Locked fixed-price BOQ — zero extra rupees charged",
  },
  {
    criterion: "Handover Timeline",
    traditional: "Verbal timelines with unpenalized multi-month delays",
    buildnest: "Written possession date backed by a daily delay penalty",
  },
  {
    criterion: "Material Authenticity",
    traditional: "Risk of unbranded steel, diluted mixes, or silent swaps",
    buildnest: "Verified ISI brands, weighbridge slips & lab certificates",
  },
  {
    criterion: "Accountability",
    traditional: "Separate architect, contractor & carpenter blame games",
    buildnest: "One unified team from sanction drawing to final key",
  },
  {
    criterion: "Progress Tracking",
    traditional: "Exhausting daily site visits required just to stay informed",
    buildnest: "Weekly WhatsApp photo/video reports & 24/7 live CCTV",
  },
  {
    criterion: "Post-Handover Peace",
    traditional: "No formal warranty once final payment is cleared",
    buildnest: "10-year structural warranty & seepage protection",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2012",
    phase: "Foundation",
    title: "Firm Started in Nagpur",
    description:
      "Founded by Rohan Shahoo as a specialized residential architecture practice dedicated to thoughtful, Vastu-aligned custom family homes.",
  },
  {
    year: "2016",
    phase: "Expansion",
    title: "Civil Construction Division",
    description:
      "Expanded in-house into full structural engineering and turnkey civil execution to ensure built homes matched drawing precision.",
  },
  {
    year: "2020",
    phase: "Innovation",
    title: "Single-Contract Model",
    description:
      "Pioneered Buildnest's fixed-price design-and-build contract, uniting materials, sanctions, interiors, and QA under one accountable roof.",
  },
  {
    year: "2024+",
    phase: "Milestone",
    title: "150+ Homes Delivered",
    description:
      "Crossed 150+ completed family residences and luxury bungalows across Nagpur and Central India with zero budget overruns.",
  },
];

export const TEAM_SLOTS: TeamSlot[] = [
  {
    slotCode: "IMG-07",
    name: "Rohan Shahoo",
    role: "Founder & Principal Architect",
    specialty: "Residential Architecture · Vastu · Strategy",
    bio: "Leads design vision, client consultations, and end-to-end accountability across every Buildnest commission in Nagpur.",
    placeholderCaption: "Editorial portrait of Architect Rohan Shahoo in studio lighting.",
  },
  {
    slotCode: "IMG-08",
    name: "Lead Structural Engineer",
    role: "Head of Civil & Structural Engineering",
    specialty: "RCC Design · Lab Testing · Safety Audits",
    bio: "Oversees foundation engineering, steel reinforcement verification, and 50+ stage-wise structural checks before every pour.",
    placeholderCaption: "Portrait placeholder — Structural Engineering Lead with blueprints.",
  },
  {
    slotCode: "IMG-09",
    name: "Head of Interior Design",
    role: "Principal Interior Architect",
    specialty: "Space Planning · Lighting · Custom Woodwork",
    bio: "Curates cohesive marble, veneer, modular kitchen, and ambient lighting schemes tailored to each family's lifestyle.",
    placeholderCaption: "Portrait placeholder — Interior Design Lead at material table.",
  },
  {
    slotCode: "IMG-10",
    name: "Site Execution Manager",
    role: "Turnkey Operations & QA Lead",
    specialty: "Scheduling · CCTV Reporting · Snag-Free Handover",
    bio: "Coordinates masons, trades, vendor dispatches, and weekly Saturday progress walkthroughs to guarantee on-time delivery.",
    placeholderCaption: "Portrait placeholder — Site Execution & QA Lead on location.",
  },
];

export const MATERIAL_PARTNERS: MaterialPartner[] = [
  { category: "Grade 53 Cement", brands: "UltraTech · Ambuja" },
  { category: "Fe-550 Steel Rebar", brands: "Kamdhenu · Fortune (ISI)" },
  { category: "CPVC / UPVC Piping", brands: "Astral · Ashirvad" },
  { category: "FR Electrical Wiring", brands: "Finolex · Polycab · Havells" },
  { category: "Timber & Plywood", brands: "Seasoned Teak · BWR-Grade" },
];

export const NAGPUR_NEIGHBORHOODS: string[] = [
  "Ramdaspeth",
  "Dharampeth",
  "Manish Nagar",
  "Somalwada",
  "Dhaba",
  "Civil Lines",
  "Wardha Road",
  "Trimurti Nagar",
  "Bajaj Nagar",
  "Laxmi Nagar",
];
