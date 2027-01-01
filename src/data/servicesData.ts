export interface ServiceGalleryItem {
  src: string;
  caption: string;
  location: string;
  projectSlug?: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  text: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  gallery: ServiceGalleryItem[];
  highlights: string[];
  processSteps: ServiceProcessStep[];
  technicalSpecs: { label: string; value: string };
  deepLink?: { label: string; href: string };
  iconType: "architecture" | "construction" | "interior" | "renovation" | "liaisoning" | "pmc";
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "architecture",
    index: "01",
    shortLabel: "Architecture & Vastu",
    title: "Architecture & Astrology Planning",
    tagline: "Astrology & Vastu-verified plans for family prosperity.",
    description:
      "Custom bungalow and house floor plans designed with verified Vastu & astrological alignment, natural air ventilation, and maximum family comfort for Nagpur's climate.",
    image: "/images/projects/govt-press-society-dhaba/elevation-v2.webp",
    gallery: [
      {
        src: "/images/projects/govt-press-society-dhaba/elevation-v2.webp",
        caption: "Contemporary Duplex Elevation & Solar Facade",
        location: "Govt. Press Society, Dhaba",
        projectSlug: "govt-press-society-dhaba",
      },
      {
        src: "/images/projects/ashirwad-nagar/elevation.webp",
        caption: "Vastu-Aligned Family Bungalow Elevation",
        location: "Ashirwad Nagar, Nagpur",
        projectSlug: "ashirwad-nagar",
      },
      {
        src: "/images/projects/koradi/elevation.webp",
        caption: "Multi-Level Balcony & Natural Daylight Planning",
        location: "Koradi Road, Nagpur",
        projectSlug: "koradi",
      },
      {
        src: "/images/projects/manewada-square/elevation.webp",
        caption: "Corner Plot Elevation with Cross-Ventilation",
        location: "Manewada Square, Nagpur",
        projectSlug: "manewada-square",
      },
    ],
    highlights: [
      "Astrology & Vastu-verified family space planning",
      "3D elevation design before work starts",
      "NMC, NIT & NMRDA municipal sanction drawings",
      "Spacious rooms with natural sunlight & air"
    ],
    processSteps: [
      { step: "01", title: "Plot & Sun Direction Check", text: "Analyzing plot orientation, Vastu zones, and Nagpur sun angles." },
      { step: "02", title: "2D & 3D House Layouts", text: "Creating 2D floor plans and photorealistic 3D elevations before work starts." },
      { step: "03", title: "Structural & Engineering Maps", text: "Delivering millimeter-accurate steel, electrical, and plumbing blueprints." },
    ],
    technicalSpecs: { label: "Vastu & Astrology", value: "100% Aligned" },
    deepLink: { label: "Explore Villa & Bungalow Design", href: "/villa-design" },
    iconType: "architecture",
  },
  {
    id: "construction",
    index: "02",
    shortLabel: "House Construction",
    title: "A-Grade House Construction",
    tagline: "Strong civil structure built for generations.",
    description:
      "Civil construction using tested ISI Mark steel (Kamdhenu / Fortune), UltraTech & Ambuja 53 cement, and 50+ quality audits to guarantee zero dampage, seepage, or cracks.",
    image: "/images/projects/ramdaspeth/property_image.webp",
    gallery: [
      {
        src: "/images/projects/ramdaspeth/property_image.webp",
        caption: "7,800 sq ft Turnkey Luxury Residence",
        location: "Ramdaspeth, Nagpur",
        projectSlug: "ramdaspeth",
      },
      {
        src: "/images/projects/office-site/img_3630.webp",
        caption: "Active Civil Execution & RCC Framing",
        location: "Nagpur Site Execution",
      },
      {
        src: "/images/projects/property-1/img_3882.webp",
        caption: "Precision Column & Slab Reinforcement",
        location: "Nagpur Residential Build",
      },
      {
        src: "/images/projects/new-amar-nagar/elevation.webp",
        caption: "Completed Turnkey Civil & Facade Handover",
        location: "New Amar Nagar, Nagpur",
        projectSlug: "new-amar-nagar",
      },
    ],
    highlights: [
      "Certified ISI Mark Steel & UltraTech / Ambuja Cement",
      "14-day slab & 2-3 day bathroom water retention checks (Zero Dampage & Seepage)",
      "Laser-level column & wall levelling checks",
      "Earthquake resistant foundation & structure"
    ],
    processSteps: [
      { step: "01", title: "Excavation & Foundation", text: "Soil testing, deep footings, and anti-termite chemical treatment." },
      { step: "02", title: "Columns & Concrete Pours", text: "Casting RCC columns and roof slabs with lab-tested concrete." },
      { step: "03", title: "Finishing & Key Handover", text: "14-day slab & 2-3 day bathroom water retention checks, 50-point audit, and handover." },
    ],
    technicalSpecs: { label: "Structural Warranty", value: "10-Year Guarantee" },
    deepLink: { label: "View Residential Construction", href: "/residential-construction" },
    iconType: "construction",
  },
  {
    id: "interiors",
    index: "03",
    shortLabel: "Home Interiors",
    title: "Custom Home Interiors",
    tagline: "Hafele & Hettich fittings, modular woodwork & marble.",
    description:
      "Complete home interior design featuring durable hardware from Hafele, Hettich, and Godrej, termite-proof modular kitchens, Italian marble flooring, and elegant lighting.",
    image: "/images/projects/dharampeth/drawing_room1.webp",
    gallery: [
      {
        src: "/images/projects/dharampeth/drawing_room1.webp",
        caption: "Bespoke Drawing Hall & Warm Cove Lighting",
        location: "Dharampeth, Nagpur",
        projectSlug: "dharampeth",
      },
      {
        src: "/images/projects/ramdaspeth/kitchen1.webp",
        caption: "Termite-Proof Modular Kitchen & Granite Counter",
        location: "Ramdaspeth, Nagpur",
        projectSlug: "ramdaspeth",
      },
      {
        src: "/images/projects/abhyankar-nagar/closet.webp",
        caption: "Factory-Finished Walk-In Wardrobe & Teak Veneer",
        location: "Abhyankar Nagar, Nagpur",
        projectSlug: "abhyankar-nagar",
      },
      {
        src: "/images/projects/dharampeth/mandir_area1.webp",
        caption: "Custom Carvings & Dedicated Mandir Suite",
        location: "Dharampeth, Nagpur",
        projectSlug: "dharampeth",
      },
    ],
    highlights: [
      "Premium hardware from Hafele, Hettich & Godrej",
      "Termite-proof & water-resistant woodwork",
      "Italian marble & anti-skid tile fitting",
      "Warm ambient ceiling & wall lighting"
    ],
    processSteps: [
      { step: "01", title: "Material & Sample Selection", text: "Choose real wood veneers, Italian marble, tiles, and fabrics with our designers." },
      { step: "02", title: "Factory Woodwork Cutting", text: "Modular kitchen and wardrobe panels precision-cut in controlled workshops." },
      { step: "03", title: "Clean Home Installation", text: "Dust-free on-site assembly of wardrobes, marble polishing, and lighting." },
    ],
    technicalSpecs: { label: "Hardware & Woodwork", value: "Hafele / Hettich / Godrej" },
    iconType: "interior",
  },
  {
    id: "renovation",
    index: "04",
    shortLabel: "Renovation & Floors",
    title: "Home Renovation & Floor Additions",
    tagline: "1st & 2nd floor expansion, structural remodeling.",
    description:
      "Expand or modernize your existing home without moving out. We handle vertical floor additions, structural load checking, kitchen/bath remodeling, and terrace waterproofing.",
    image: "/images/projects/manish-nagar/property_image.webp",
    gallery: [
      {
        src: "/images/projects/manish-nagar/property_image.webp",
        caption: "Modernized Multi-Floor Residential Facade",
        location: "Manish Nagar, Nagpur",
        projectSlug: "manish-nagar",
      },
      {
        src: "/images/projects/manish-nagar/drawing_room1.webp",
        caption: "Complete Living Room Structural Remodeling",
        location: "Manish Nagar, Nagpur",
        projectSlug: "manish-nagar",
      },
      {
        src: "/images/projects/abhyankar-nagar/dining1.webp",
        caption: "Open-Concept Dining & Flooring Upgrade",
        location: "Abhyankar Nagar, Nagpur",
        projectSlug: "abhyankar-nagar",
      },
      {
        src: "/images/projects/uday-nagar/elevation.webp",
        caption: "Vertical Floor Addition & Exterior Refresh",
        location: "Uday Nagar, Nagpur",
        projectSlug: "uday-nagar",
      },
    ],
    highlights: [
      "Structural column & foundation load verification",
      "1st & 2nd floor vertical home additions",
      "Leak-proof terrace waterproofing & finishing",
      "Kitchen & bathroom modern remodeling"
    ],
    processSteps: [
      { step: "01", title: "Structural Load Audit", text: "Testing existing columns, footings, and slab capacity before expansion." },
      { step: "02", title: "Phased Remodeling Plan", text: "Sequencing civil and interior work so disruption stays minimal." },
      { step: "03", title: "Waterproofing & Upgrade", text: "Leak-proof terrace sealing, modern utilities, and fresh facade finishing." },
    ],
    technicalSpecs: { label: "Structural Safety", value: "Load Tested" },
    iconType: "renovation",
  },
  {
    id: "sanctions",
    index: "05",
    shortLabel: "NMC / NIT / NMRDA",
    title: "NMC / NIT / NMRDA Map Sanctions",
    tagline: "Fast municipal approvals with zero hassle.",
    description:
      "We handle all government paperwork, sanction drawings, NMC, NIT & NMRDA clearances, and structural stability certificates so your build stays 100% legal.",
    image: "/images/projects/jaitala/elevation.webp",
    gallery: [
      {
        src: "/images/projects/jaitala/elevation.webp",
        caption: "100% Sanctioned Residential Elevation",
        location: "Jaitala, Nagpur",
        projectSlug: "jaitala",
      },
      {
        src: "/images/projects/chatrapati-nagar/p7.webp",
        caption: "NMC-Approved Urban Plot Development",
        location: "Chatrapati Nagar, Nagpur",
        projectSlug: "chatrapati-nagar",
      },
      {
        src: "/images/projects/laxmi-nagar/p14.webp",
        caption: "Code-Compliant Setbacks & FSI Utilization",
        location: "Laxmi Nagar, Nagpur",
        projectSlug: "laxmi-nagar",
      },
      {
        src: "/images/projects/laxmi-nagar/p14a.webp",
        caption: "Approved Multi-Storey Residence Execution",
        location: "Laxmi Nagar, Nagpur",
        projectSlug: "laxmi-nagar",
      },
    ],
    highlights: [
      "NMC, NIT & NMRDA building permit approvals",
      "Structural stability engineer clearance",
      "Water & electricity connection assistance",
      "Complete legal documentation peace of mind"
    ],
    processSteps: [
      { step: "01", title: "Plot & FSI Verification", text: "Checking RL/TP norms, setbacks, and permissible built-up area." },
      { step: "02", title: "Submission Drawings", text: "Preparing licensed architect & structural engineer sanction blueprints." },
      { step: "03", title: "Clearance & Commencement", text: "Securing NMC / NIT / NMRDA approvals and utility connections." },
    ],
    technicalSpecs: { label: "Legal Status", value: "100% Sanctioned" },
    iconType: "liaisoning",
  },
  {
    id: "supervision",
    index: "06",
    shortLabel: "Site Supervision",
    title: "Site Progress Supervision",
    tagline: "Weekly phone updates & live CCTV site access.",
    description:
      "Dedicated architect oversight, multi-point material testing, and weekly video digests sent straight to your phone so you don't have to visit daily.",
    image: "/images/projects/office-site/img_3631.webp",
    gallery: [
      {
        src: "/images/projects/office-site/img_3636.webp",
        caption: "On-Site Engineering & Quality Inspection",
        location: "Nagpur Active Site",
      },
      {
        src: "/images/projects/office-site/img_3637.webp",
        caption: "Rebar & Concrete Pour Supervision",
        location: "Nagpur Active Site",
      },
      {
        src: "/images/projects/property-1/img_3887.webp",
        caption: "Stage-by-Stage Milestone Verification",
        location: "Nagpur Residential Site",
      },
      {
        src: "/images/projects/office-site/img_3631.webp",
        caption: "Weekly Photo Digest & Material Audit",
        location: "Nagpur Active Site",
      },
    ],
    highlights: [
      "Weekly WhatsApp photo & video digests",
      "Live 24/7 site CCTV stream access",
      "On-site material quality inspection",
      "Fixed milestone timeline monitoring"
    ],
    processSteps: [
      { step: "01", title: "BOQ & Material Audit", text: "Verifying contractor invoices, steel weight, and cement batch grades." },
      { step: "02", title: "Unannounced Site Checks", text: "Inspecting rebar spacing, concrete slump, and curing schedules." },
      { step: "03", title: "Weekly Phone Reports", text: "Sending photo digests, CCTV access, and stage sign-off certificates." },
    ],
    technicalSpecs: { label: "Site Monitoring", value: "24/7 Live CCTV" },
    deepLink: { label: "Explore Turnkey Construction", href: "/turnkey-construction" },
    iconType: "pmc",
  },
];
