export interface ProcessStep {
  num: string;
  phase: string;
  title: string;
  desc: string;
  deliverables: string[];
  iconType: "concept" | "cad" | "permits" | "civil" | "fitouts" | "handover";
  bgImage: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    phase: "Step 1",
    title: "Free Proposal Drawings",
    desc: "We analyze your plot dimensions and design Astrology & Vastu-verified 2D floor plans with an initial budget estimate—completely free before any commitment.",
    deliverables: ["Astrology & Vastu Floor Plan", "Free Plot Feasibility Review", "Initial Budget Estimate"],
    iconType: "concept",
    bgImage: "/images/process/step-1-drawings.jpg",
  },
  {
    num: "02",
    phase: "Step 2",
    title: "Fixed Price Contract",
    desc: "Finalize your home's 3D elevation design and sign a locked-budget BOQ agreement with 0 hidden costs and a guaranteed written possession date.",
    deliverables: ["Locked Price BOQ Agreement", "Written Handover Date Guarantee", "NMC, NIT & NMRDA Sanction Clearance"],
    iconType: "cad",
    bgImage: "/images/process/step-2-contract.jpg",
  },
  {
    num: "03",
    phase: "Step 3",
    title: "A-Grade Civil Work",
    desc: "Excavation, certified Kamdhenu / Fortune ISI steel rebar tying, and UltraTech & Ambuja concrete casting with a strict 14-day slab ponding check.",
    deliverables: ["Heavy RCC Columns & Beams", "Certified ISI Steel Reinforcement", "14-Day Slab Water Retention Check"],
    iconType: "civil",
    bgImage: "/images/process/step-3-civil.jpg",
  },
  {
    num: "04",
    phase: "Step 4",
    title: "Customised Interiors",
    desc: "Tailored modular woodwork, premium fittings, and durable hardware from Hafele, Hettich, and Godrej—paired with concealed piping and flame-retardant wiring.",
    deliverables: ["Hafele & Hettich Hardware", "Godrej Locks & Safety Systems", "Termite-Proof Modular Kitchen"],
    iconType: "fitouts",
    bgImage: "/images/process/step-4-interiors.jpg",
  },
  {
    num: "05",
    phase: "Step 5",
    title: "Key Handover & Warranty",
    desc: "Thorough 50-point quality audit, site deep cleaning, and ready-to-move-in key handover backed by our 10-year structural warranty.",
    deliverables: ["50-Point Quality Certificate", "10-Year Structural Warranty", "Chabbi (Key) Handover"],
    iconType: "handover",
    bgImage: "/images/process/step-5-handover.jpg",
  },
];
