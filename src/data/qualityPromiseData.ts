export interface PromiseDetail {
  label: string;
  desc: string;
}

export const QUALITY_PROMISES_DATA: QualityPromiseItem[] = [
  {
    title: "50+ Quality Checks Before Every Stage",
    description: "Every foundation pour, column, and brick wall undergoes multi-stage structural testing overseen by senior engineers so your home stays crack-free and fully protected against dampage & seepage for decades.",
    details: [
      { label: "7, 14 & 28-Day Concrete Cube Tests", desc: "Lab testing of concrete samples to guarantee maximum strength." },
      { label: "Laser-Guided Column Alignment", desc: "Ensures vertical columns are 100% straight and balanced." },
      { label: "Exact Steel Cover Block Check", desc: "Prevents steel rebar from rusting inside concrete walls." },
      { label: "14-Day Water Retention Check (2-3 Days Bathroom)", desc: "Rigorous water retention testing on all roof slabs (14 days) and bathrooms (2-3 days) to guarantee zero dampage & seepage before laying floor tiles." },
      { label: "Digital Wall Spirit Level Checks", desc: "Guarantees perfectly square masonry walls for flawless tile alignment." }
    ]
  },
  {
    title: "Material Authenticity & Live Site Tracking",
    description: "We don't just promise top brands—we verify them on site. You receive weighbridge slips, manufacturer test certificates, and 24/7 CCTV tracking for complete peace of mind.",
    details: [
      { label: "Direct Weighbridge Receipts", desc: "Exact weight validation logs for every steel rebar delivery." },
      { label: "24/7 Live Site CCTV Feeds", desc: "View live camera streams of your home construction anytime on your phone." },
      { label: "Manufacturer Strength Certificates", desc: "Certified steel & cement strength reports from authorized factory dispatches." },
      { label: "Slump & Concrete Cube Lab Tests", desc: "Periodic laboratory compression testing to verify concrete curing strength." },
      { label: "Weekly WhatsApp Progress Updates", desc: "Photos, video walk-throughs, and work logs delivered every Saturday." }
    ]
  },
  {
    title: "100% Certified Brand Materials Only",
    description: "We only use India's most trusted building brands. No local unbranded steel, no cheap cement, and no sub-standard piping.",
    details: [
      { label: "Structural Rebar Steel", desc: "Kamdhenu Steel, Fortune Steel (ISI Mark Fe-550 Grade)" },
      { label: "Grade 53 Construction Cement", desc: "UltraTech & Ambuja Cement" },
      { label: "Concealed Plumbing & Piping", desc: "Astral, Ashirvad (Lead-free CPVC/UPVC)" },
      { label: "Flame-Retardant Wiring", desc: "Finolex, Polycab, Havells" },
      { label: "Termite-Proof Teak & Wood", desc: "Seasoned Teakwood & BWR-Grade Plywood" }
    ]
  },
];

export interface QualityPromiseItem {
  title: string;
  description: string;
  details: PromiseDetail[];
}
