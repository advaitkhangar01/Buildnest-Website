export interface ServiceItem {
  index: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  technicalSpecs: { label: string; value: string };
  iconType: "architecture" | "construction" | "interior" | "renovation" | "liaisoning" | "pmc";
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    index: "01",
    title: "Architecture & Astrology Planning",
    tagline: "Astrology & Vastu-verified plans for family prosperity.",
    description:
      "Custom bungalow and house floor plans designed with verified Vastu & astrological alignment, natural air ventilation, and maximum family comfort for Nagpur's climate.",
    image: "/images/tiles/p1.webp",
    highlights: [
      "Astrology & Vastu-verified family space planning",
      "3D elevation design before work starts",
      "NMC, NIT & NMRDA municipal sanction drawings",
      "Spacious rooms with natural sunlight & air"
    ],
    technicalSpecs: { label: "Vastu & Astrology", value: "100% Aligned" },
    iconType: "architecture",
  },
  {
    index: "02",
    title: "A-Grade House Construction",
    tagline: "Strong civil structure built for generations.",
    description:
      "Civil construction using tested ISI Mark steel (Kamdhenu / Fortune), UltraTech & Ambuja 53 cement, and 50+ quality audits to guarantee zero dampage, seepage, or cracks.",
    image: "/images/services/construction.webp",
    highlights: [
      "Certified ISI Mark Steel & UltraTech / Ambuja Cement",
      "14-day slab & 2-3 day bathroom water retention checks (Zero Dampage & Seepage)",
      "Laser-level column & wall levelling checks",
      "Earthquake resistant foundation & structure"
    ],
    technicalSpecs: { label: "Structural Warranty", value: "10-Year Guarantee" },
    iconType: "construction",
  },
  {
    index: "03",
    title: "Custom Home Interiors",
    tagline: "Hafele & Hettich fittings, modular woodwork & marble.",
    description:
      "Complete home interior design featuring durable hardware from Hafele, Hettich, and Godrej, termite-proof modular kitchens, Italian marble flooring, and elegant lighting.",
    image: "/images/services/interior.webp",
    highlights: [
      "Premium hardware from Hafele, Hettich & Godrej",
      "Termite-proof & water-resistant woodwork",
      "Italian marble & anti-skid tile fitting",
      "Warm ambient ceiling & wall lighting"
    ],
    technicalSpecs: { label: "Hardware & Woodwork", value: "Hafele / Hettich / Godrej" },
    iconType: "interior",
  },
  {
    index: "04",
    title: "Home Renovation & Floor Additions",
    tagline: "1st & 2nd floor expansion, structural remodeling.",
    description:
      "Expand or modernize your existing home without moving out. We handle vertical floor additions, structural load checking, kitchen/bath remodeling, and terrace waterproofing.",
    image: "/images/tiles/p6.webp",
    highlights: [
      "Structural column & foundation load verification",
      "1st & 2nd floor vertical home additions",
      "Leak-proof terrace waterproofing & finishing",
      "Kitchen & bathroom modern remodeling"
    ],
    technicalSpecs: { label: "Structural Safety", value: "Load Tested" },
    iconType: "renovation",
  },
  {
    index: "05",
    title: "NMC / NIT / MRDA Map Sanctions",
    tagline: "Fast municipal approvals with zero hassle.",
    description:
      "We handle all government paperwork, sanction drawings, NMC, NIT & MRDA clearances, and structural stability certificates so your build stays 100% legal.",
    image: "/images/tiles/p9.webp",
    highlights: [
      "NMC, NIT & MRDA building permit approvals",
      "Structural stability engineer clearance",
      "Water & electricity connection assistance",
      "Complete legal documentation peace of mind"
    ],
    technicalSpecs: { label: "Legal Status", value: "100% Sanctioned" },
    iconType: "liaisoning",
  },
  {
    index: "06",
    title: "Site Progress Supervision",
    tagline: "Weekly phone updates & live CCTV site access.",
    description:
      "Dedicated architect oversight, multi-point material testing, and weekly video digests sent straight to your phone so you don't have to visit daily.",
    image: "/images/services/project_management.webp",
    highlights: [
      "Weekly WhatsApp photo & video digests",
      "Live 24/7 site CCTV stream access",
      "On-site material quality inspection",
      "Fixed milestone timeline monitoring"
    ],
    technicalSpecs: { label: "Site Monitoring", value: "24/7 Live CCTV" },
    iconType: "pmc",
  },
];
