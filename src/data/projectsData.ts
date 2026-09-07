export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categoryTag: "residential" | "bungalow" | "interiors" | "turnkey" | "commercial";
  location: string;
  year: string;
  area: string;
  client: string;
  duration: string;
  services: string[];
  heroImage: string;
  galleryImages: string[];
  aspectRatio?: string;
  overview: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  specs: ProjectSpec[];
  architecturalHighlights?: string[];
  testimonial?: ProjectTestimonial;
}

export const PROJECTS_DATA: Record<string, ProjectData> = {
  "ramdaspeth": {
    id: "proj-ramdaspeth",
    slug: "ramdaspeth",
    title: "Ramdaspeth Luxury Residence",
    subtitle: "An expansive luxury private residence in Ramdaspeth featuring bespoke modular kitchen, spacious drawing halls, and warm ambient lighting.",
    category: "Luxury Residence",
    categoryTag: "bungalow",
    location: "Ramdaspeth, Nagpur",
    year: "2024",
    area: "7,800 sq ft",
    client: "Khandelwal Family",
    duration: "14 Months",
    services: [
      "House Architecture",
      "Turnkey Civil Construction",
      "Interior Space Planning",
      "Custom Modular Kitchen",
    ],
    heroImage: "/images/projects/ramdaspeth/property_image.webp",
    galleryImages: [
      "/images/projects/ramdaspeth/property_image.webp",
      "/images/projects/ramdaspeth/drawing_room1.webp",
      "/images/projects/ramdaspeth/drawing_room2.webp",
      "/images/projects/ramdaspeth/drawing_room3.webp",
      "/images/projects/ramdaspeth/drawing_room4.webp",
      "/images/projects/ramdaspeth/drawing_room5.webp",
      "/images/projects/ramdaspeth/dining1.webp",
      "/images/projects/ramdaspeth/dining2.webp",
      "/images/projects/ramdaspeth/kitchen1.webp",
      "/images/projects/ramdaspeth/kitchen2.webp",
    ],
    overview:
      "A premier 7,800 sq ft private residence built in Ramdaspeth, Nagpur. Designed with flowing open living spaces, Italian marble accents, and acoustic-treated ceiling lights, this home combines luxury with everyday family comfort.",
    challenge:
      "Coordinating multi-tier interior carpentry, double-slab electrical conduit routing, and luxury finishes within a tight urban plot.",
    solution:
      "Implemented BIM 3D clash-detection blueprints, precision pre-cut cabinetry, and moisture-sealed foundation retention.",
    keyFeatures: [
      "Expansive drawing and living salons with indirect LED coves",
      "Custom modular kitchen with anti-termite hydraulic cabinetry",
      "Double dining setup with natural granite and wood integration",
      "Smart HVAC distribution and summer heat mitigation",
      "Triple-coat water retention tested bathrooms and terrace",
    ],
    specs: [
      { label: "Structure Type", value: "RCC Frame & ISI Fe-550 Steel" },
      { label: "Flooring", value: "Italian Marble & Honed Tiles" },
      { label: "Kitchen Hardware", value: "Termite-Proof Soft-Close Modular Units" },
      { label: "Waterproofing", value: "14-Day Retention Tested (Zero Seepage)" },
      { label: "Power Backup", value: "Integrated Rooftop Solar & Inverter Grid" },
    ],
    architecturalHighlights: [
      "Floor-to-ceiling glass connections maximizing natural ventilation.",
      "Bespoke ceiling coves creating warm ambient living zones.",
      "Hand-finished carpentry details tailored to family living.",
    ],
    testimonial: {
      quote:
        "Buildnest managed our Ramdaspeth home from foundation to interior handover with absolute transparency. Their craftsmanship is second to none.",
      author: "Dr. Rajesh Khandelwal",
      role: "Homeowner, Ramdaspeth",
    },
  },

  "residence-of-concrete-elements": {
    id: "proj-2",
    slug: "residence-of-concrete-elements",
    title: "Civil Lines Family Home",
    subtitle: "A modern 8,200 sq ft house built with strong concrete walls, teakwood fittings, and a cool internal courtyard.",
    category: "Family Home",
    categoryTag: "residential",
    location: "Civil Lines, Nagpur",
    year: "2023",
    area: "8,200 sq ft",
    client: "Dr. Sharma & Family",
    duration: "12 Months",
    services: [
      "House Architecture",
      "Interior Design",
      "Garden Planning",
      "Custom Woodwork",
    ],
    heroImage: "/images/projects/property-1/img_3882.webp",
    galleryImages: [
      "/images/projects/property-1/img_3882.webp",
      "/images/projects/property-1/img_3887.webp",
      "/images/projects/property-1/img_3889.webp",
      "/images/projects/property-1/img_3893.webp",
    ],
    aspectRatio: "aspect-[3/4]",
    overview:
      "A peaceful family home constructed with strong exposed concrete walls, Kota stone flooring, and teakwood panels. Designed around a central courtyard, the house stays naturally ventilated and cool during Nagpur summers.",
    challenge:
      "Building a long-lasting concrete house with zero dampage & seepage and concealed electrical wiring built directly into solid concrete walls.",
    solution:
      "Used precision shuttering molds, high-grade UltraTech & Ambuja concrete, and 14-day water retention testing before finishing.",
    keyFeatures: [
      "Durable exposed concrete structural walls built for 50+ years",
      "Central water fountain with floating stone staircase steps",
      "Concealed smart lighting and hidden air conditioning ducts",
      "Private master bedroom suite opening into a private garden",
      "Summer-cool floor plan keeping direct afternoon sun out",
    ],
    specs: [
      { label: "Wall Construction", value: "High-Strength Smooth Concrete Walls" },
      { label: "Woodwork Material", value: "100% Seasoned Teakwood" },
      { label: "Courtyard Feature", value: "Granite Water Fountain Pool" },
      { label: "Flooring", value: "Honed Kota Stone & Italian Marble" },
      { label: "Water Retention & Waterproofing", value: "14-Day Water Retention Tested (Zero Dampage & Seepage)" },
    ],
    architecturalHighlights: [
      "Large glass sliding doors opening living rooms directly into the garden.",
      "Floating concrete staircase anchored into a 12-inch RCC shear wall.",
      "Custom metal window louvers casting pleasant shade patterns.",
    ],
    testimonial: {
      quote:
        "Living in this home is a joy for our family. Buildnest completed our civil structure and interior with complete budget transparency.",
      author: "Dr. Ananya Sharma",
      role: "Homeowner",
    },
  },

  "dharampeth": {
    id: "proj-dharampeth",
    slug: "dharampeth",
    title: "Dharampeth Contemporary Villa",
    subtitle: "A masterfully crafted 4-bedroom villa featuring custom teakwood woodwork, marble bar counter, and hand-carved mandir sanctuary.",
    category: "Contemporary Villa",
    categoryTag: "residential",
    location: "Dharampeth, Nagpur",
    year: "2024",
    area: "9,800 sq ft",
    client: "Kulkarni Family",
    duration: "14 Months",
    services: [
      "Civil Construction",
      "Architectural Layouts",
      "Interior Carpentry",
      "Bespoke Mandir Architecture",
    ],
    heroImage: "/images/projects/dharampeth/property_image.webp",
    galleryImages: [
      "/images/projects/dharampeth/property_image.webp",
      "/images/projects/dharampeth/drawing_room1.webp",
      "/images/projects/dharampeth/drawing_room2.webp",
      "/images/projects/dharampeth/drawing_room3.webp",
      "/images/projects/dharampeth/bedroom1.webp",
      "/images/projects/dharampeth/bedroom2.webp",
      "/images/projects/dharampeth/bedroom3.webp",
      "/images/projects/dharampeth/bedroom4.webp",
      "/images/projects/dharampeth/bar_counter.webp",
      "/images/projects/dharampeth/mandir_area1.webp",
      "/images/projects/dharampeth/mandir_area2.webp",
    ],
    overview:
      "An architectural standout in Dharampeth, this 9,800 sq ft contemporary villa centers on daylight optimization and tactile luxury. Features four en-suite bedrooms, dual family entertainment spaces, and an artisan mandir with integrated ambient lighting.",
    challenge:
      "Designing an open, bright interior layout that insulates against summer afternoon heat while maintaining total street privacy.",
    solution:
      "Deep shaded window reveals, high-thermal AAC wall blocks, and acoustic double-glazed windows throughout all master suites.",
    keyFeatures: [
      "Architectural drawing room with signature feature wall and marble inlays",
      "Four luxury bedroom suites with walk-in wardrobes and attached baths",
      "Dedicated entertainment bar counter lounge",
      "Custom marble-carved mandir alcove with backlighting",
      "Heavy-duty concealed plumbing with individual isolation valves",
    ],
    specs: [
      { label: "Wall Construction", value: "High-Thermal AAC Block Masonry" },
      { label: "Woodwork", value: "100% Seasoned Teakwood & Marine Ply" },
      { label: "Sanitaryware", value: "Kohler / Grohe Concealed Diverters" },
      { label: "Insulation", value: "Thermal Roof Screed & Heat Barriers" },
      { label: "Security", value: "Smart Video Doorbell & Touchscreen Access" },
    ],
    architecturalHighlights: [
      "Artisan mandir sanctum oriented to optimal Vastu coordinates.",
      "Custom bar counter with backlit natural stone surfaces.",
      "Deep covered balconies framing lush neighborhood tree canopies.",
    ],
    testimonial: {
      quote:
        "Living in our Dharampeth home brings total peace of mind. Buildnest delivered every detail on budget with exceptional engineering quality.",
      author: "Prakash Kulkarni",
      role: "Managing Partner, Kulkarni Group",
    },
  },

  "manish-nagar": {
    id: "proj-manish",
    slug: "manish-nagar",
    title: "Manish Nagar Premium Estate",
    subtitle: "A modern residential duplex featuring double-height drawing rooms, 3 spacious bedroom suites, and clean contemporary finishes.",
    category: "Premium Estate",
    categoryTag: "residential",
    location: "Manish Nagar, Nagpur",
    year: "2024",
    area: "5,800 sq ft",
    client: "Verma Residence",
    duration: "10 Months",
    services: [
      "Space Planning",
      "Structural Construction",
      "Interior Finishing",
      "Lighting Design",
    ],
    heroImage: "/images/projects/manish-nagar/property_image.webp",
    galleryImages: [
      "/images/projects/manish-nagar/property_image.webp",
      "/images/projects/manish-nagar/drawing_room1.webp",
      "/images/projects/manish-nagar/drawing_room2.webp",
      "/images/projects/manish-nagar/drawing_room3.webp",
      "/images/projects/manish-nagar/bedroom1.webp",
      "/images/projects/manish-nagar/bedroom2.webp",
      "/images/projects/manish-nagar/bedroom3.webp",
    ],
    overview:
      "Situated in Manish Nagar, this 5,800 sq ft duplex combines high-performance structural durability with contemporary interiors. The home includes three luxurious bedroom suites and multifaceted drawing spaces with subtle color palettes.",
    challenge:
      "Optimizing room proportions on a rectangular plot while ensuring natural light and cross ventilation in every bedroom.",
    solution:
      "Offsetting bedroom placement with recessed balcony gardens and vertical ventilation shafts for continuous air circulation.",
    keyFeatures: [
      "Double-height drawing salon with linear warm LED fixtures",
      "Three king-sized bedroom suites with en-suite bathrooms",
      "Concealed copper AC piping and structured internet cabling throughout",
      "Double-plaster exterior with weather-shield elastomeric coatings",
      "2-3 day bathroom ponding tests ensuring zero moisture migration",
    ],
    specs: [
      { label: "Concrete Grade", value: "M25 / M30 Ready-Mix Concrete" },
      { label: "Steel Brand", value: "Kamdhenu / Fortune Fe-550 TMT" },
      { label: "Electrical", value: "Polycab FRLS Wires & Schneider Switches" },
      { label: "Plumbing", value: "Astral CPVC / UPVC Pipes with Pressure Test" },
      { label: "Paint", value: "Asian Paints Royale Luxury Interior Emulsion" },
    ],
    architecturalHighlights: [
      "Floating staircase with glass balustrades connecting ground and first floors.",
      "Recessed light niches accentuating architectural verticality.",
      "Balcony planters acting as natural solar shading.",
    ],
    testimonial: {
      quote:
        "Buildnest is the most dependable construction firm in Nagpur. Their timeline adherence and zero budget overrun policy was refreshing.",
      author: "Amit Verma",
      role: "IT Director, Manish Nagar",
    },
  },

  "abhyankar-nagar": {
    id: "proj-abhyankar",
    slug: "abhyankar-nagar",
    title: "Abhyankar Nagar Family Bungalow",
    subtitle: "A serene family bungalow with integrated mandir sanctum, custom master closet, and expansive dining space.",
    category: "Family Bungalow",
    categoryTag: "bungalow",
    location: "Abhyankar Nagar, Nagpur",
    year: "2024",
    area: "6,500 sq ft",
    client: "Patil Family",
    duration: "11 Months",
    services: [
      "Architectural Planning",
      "Turnkey Construction",
      "Interior Woodwork",
      "Mandir Design",
    ],
    heroImage: "/images/projects/abhyankar-nagar/property_image.webp",
    galleryImages: [
      "/images/projects/abhyankar-nagar/property_image.webp",
      "/images/projects/abhyankar-nagar/drawing_room1.webp",
      "/images/projects/abhyankar-nagar/drawing_room2.webp",
      "/images/projects/abhyankar-nagar/dining1.webp",
      "/images/projects/abhyankar-nagar/bedroom1.webp",
      "/images/projects/abhyankar-nagar/bedroom2.webp",
      "/images/projects/abhyankar-nagar/closet.webp",
      "/images/projects/abhyankar-nagar/mandir_area.webp",
    ],
    overview:
      "Designed for a multi-generation household in Abhyankar Nagar, this 6,500 sq ft home emphasizes privacy, seamless flow, and serene prayer spaces. Features open drawing rooms with warm indirect cove lighting and a custom walk-in dressing wardrobe.",
    challenge:
      "Integrating traditional Vastu prayer space requirements within a crisp, modern aesthetic and limited urban footprint.",
    solution:
      "Crafted a semi-private jaali-partitioned mandir room bathed in morning sunlight from an eastern light well.",
    keyFeatures: [
      "Dedicated marble mandir room with backlighting and brass accents",
      "Open-concept drawing and dining hall for family festive gatherings",
      "Walk-in master closet with dust-sealed tinted glass wardrobe shutters",
      "Sound-insulated bedroom suites with acoustic door seals",
      "Complete anti-termite chemical soil injection treatment",
    ],
    specs: [
      { label: "Foundation", value: "Under-Reamed RCC Pile & Raft System" },
      { label: "Woodwork", value: "Marine Grade BWP Plywood & Teak Veneer" },
      { label: "Sanction", value: "100% NMC Sanctioned Drawings" },
      { label: "Flooring", value: "800x1600mm Glazed Vitrified Tiles" },
      { label: "Warranty", value: "10-Year Structural Guarantee" },
    ],
    architecturalHighlights: [
      "Eastern light well illuminating the central mandir area.",
      "Custom floor-to-ceiling closet with integrated sensor lighting.",
      "Flush-finished architraves for ultra-clean wall geometry.",
    ],
    testimonial: {
      quote:
        "Our family loves every corner of our new house. The mandir and drawing room exceeded our expectations in both design and build quality.",
      author: "Suresh Patil",
      role: "Homeowner, Abhyankar Nagar",
    },
  },

  "corporate-innovation-hq": {
    id: "proj-6",
    slug: "corporate-innovation-hq",
    title: "MIHAN Modern Estate & Agency",
    subtitle: "An 8,500 sq ft private family residence and architecture agency built with structural steel framing, solar power, and low energy costs.",
    category: "Executive Residence",
    categoryTag: "residential",
    location: "Wardha Road / MIHAN, Nagpur",
    year: "2024",
    area: "8,500 sq ft",
    client: "Deshmukh Family",
    duration: "14 Months",
    services: [
      "Residential Architecture",
      "Complete House Construction",
      "Home Interior Design",
      "NMC, NIT & MRDA Sanctions",
    ],
    heroImage: "/images/projects/office-site/img_3630.webp",
    galleryImages: [
      "/images/projects/office-site/img_3630.webp",
      "/images/projects/office-site/img_3631.webp",
      "/images/projects/office-site/img_3636.webp",
      "/images/projects/office-site/img_3637.webp",
      "/images/projects/office-site/img_3638.webp",
    ],
    aspectRatio: "aspect-[16/11]",
    overview:
      "A custom-built 8,500 sq ft contemporary family residence and private workspace built in the expanding green corridor of Nagpur. Features open double-height family halls, landscaped courtyards, high-speed power backup, and rooftop solar grids.",
    challenge:
      "Constructing large open living halls without center pillars while keeping internal room temperatures comfortable during Nagpur summers.",
    solution:
      "Integrated composite steel beam grids with high-thermal-mass AAC block masonry and high-performance cross-ventilation shafts.",
    keyFeatures: [
      "Modular glass facade with exterior sun louvers",
      "Open living halls with acoustic noise-canceling wood panels",
      "15kW rooftop solar power generation grid",
      "Central family lounge & private home library",
      "Biometric door security & 24/7 CCTV camera coverage",
    ],
    specs: [
      { label: "Building Class", value: "Luxury Residential Estate" },
      { label: "Structure", value: "Kamdhenu / Fortune Steel Frame & Heavy Duty RCC" },
      { label: "Acoustics", value: "Acoustic Noise-Reduction Ceiling" },
      { label: "Green Rating", value: "Energy-Saving Home Design" },
      { label: "Power Grid", value: "15kW Rooftop Solar System" },
    ],
    architecturalHighlights: [
      "Double-height entry foyer for natural daylight.",
      "Exterior bronze aluminum fins creating an eye-catching home elevation.",
      "Rooftop pergola terrace with shaded seating.",
    ],
    testimonial: {
      quote:
        "Buildnest completed our family estate ahead of schedule. Their engineering team handled everything from foundation to finishes seamlessly.",
      author: "Aditya Deshmukh",
      role: "Homeowner, Nagpur",
    },
  },

  "chatrapati-nagar": {
    id: "proj-chatrapati",
    slug: "chatrapati-nagar",
    title: "Chatrapati Nagar Executive Residence",
    subtitle: "Contemporary multi-level residence with distinct architectural facade elements and sun-shading profiles.",
    category: "Executive Residence",
    categoryTag: "bungalow",
    location: "Chatrapati Nagar, Nagpur",
    year: "2023",
    area: "6,200 sq ft",
    client: "Joshi Family",
    duration: "12 Months",
    services: [
      "Elevation Design",
      "Civil Engineering",
      "Flooring & Cladding",
      "Liaisoning",
    ],
    heroImage: "/images/projects/chatrapati-nagar/p7.webp",
    galleryImages: [
      "/images/projects/chatrapati-nagar/p7.webp",
      "/images/projects/chatrapati-nagar/p7a.webp",
      "/images/projects/chatrapati-nagar/p7b.webp",
      "/images/projects/chatrapati-nagar/p7c.webp",
      "/images/projects/chatrapati-nagar/p7d.webp",
      "/images/projects/chatrapati-nagar/p7e.webp",
    ],
    overview:
      "An executive multi-level home in Chatrapati Nagar that balances bold exterior massing with warm, sunlit interior spaces. Built with heavy-duty RCC frameworks and stone-clad elevation accents.",
    challenge:
      "Building close to neighboring structures while guaranteeing structural stability and zero vibration transfer.",
    solution:
      "Deep pile foundations, independent boundary retainers, and vibration-damped floor slabs.",
    keyFeatures: [
      "Modern geometric facade with low-maintenance exterior panels",
      "Spacious interior layouts with high ceilings",
      "Custom bathroom tiling with moisture-impermeable grout",
      "Automated terrace drainage avoiding monsoon waterlogging",
      "Structural safety certificate issued by licensed engineers",
    ],
    specs: [
      { label: "Structure", value: "RCC Frame with Seismic Zone III Resistance" },
      { label: "Exterior", value: "HPL Panels & Anti-Fungal Weather Coat" },
      { label: "Glazing", value: "Toughened Heat-Resistant Float Glass" },
      { label: "Terrace", value: "Brick Bat Coba with Polyurethane Coating" },
      { label: "Sanctions", value: "NIT Approved Blueprints" },
    ],
    architecturalHighlights: [
      "Cantilevered roof overhangs shielding windows from afternoon solar glare.",
      "Clean exterior lines blending modern architecture with durable materials.",
    ],
    testimonial: {
      quote:
        "From map sanctioning to the final coat of paint, Buildnest delivered exemplary craftsmanship.",
      author: "Nitin Joshi",
      role: "Executive, Chatrapati Nagar",
    },
  },

  "laxmi-nagar": {
    id: "proj-laxmi",
    slug: "laxmi-nagar",
    title: "Laxmi Nagar Custom Bungalow",
    subtitle: "Private urban residence designed with structural precision, high thermal efficiency, and open family living areas.",
    category: "Custom Bungalow",
    categoryTag: "residential",
    location: "Laxmi Nagar, Nagpur",
    year: "2023",
    area: "5,400 sq ft",
    client: "Gokhale Family",
    duration: "10 Months",
    services: [
      "Complete House Construction",
      "Structural Blueprints",
      "Interior Styling",
      "Quality Supervision",
    ],
    heroImage: "/images/projects/laxmi-nagar/p14.webp",
    galleryImages: [
      "/images/projects/laxmi-nagar/p14.webp",
      "/images/projects/laxmi-nagar/p14a.webp",
      "/images/projects/laxmi-nagar/p14b.webp",
      "/images/projects/laxmi-nagar/p14c.webp",
      "/images/projects/laxmi-nagar/p14d.webp",
    ],
    overview:
      "A bespoke custom bungalow nestled in Laxmi Nagar, designed to maximize internal space and family comfort while utilizing premium stone finishes and durable construction methods.",
    challenge:
      "Navigating compact urban site logistics and narrow access roads during concrete pouring.",
    solution:
      "Coordinated nighttime ready-mix pumping schedules and localized batch quality testing for uninterrupted concrete hydration.",
    keyFeatures: [
      "Custom facade composition with durable exterior stone textures",
      "Spacious hall and bedroom designs with abundant natural lighting",
      "Waterproofing tested with ponding over slabs and balconies",
      "High quality concealed sanitaryware and electrical connections",
      "Long-term structural warranty backing all civil work",
    ],
    specs: [
      { label: "Cement", value: "UltraTech 53 Grade OPC / PPC" },
      { label: "Steel", value: "ISI Marked Corrosion-Resistant Fe-550 Rebar" },
      { label: "Water Proofing", value: "14-Day Full Retention Tested" },
      { label: "Approvals", value: "100% NMC Sanctioned & Compliant" },
    ],
    architecturalHighlights: [
      "Optimized floor layout with zero dead space.",
      "Solid masonry walls delivering natural thermal and acoustic insulation.",
    ],
    testimonial: {
      quote:
        "Buildnest made our home construction enjoyable and completely transparent. Highly recommended for anyone in Nagpur!",
      author: "Anand Gokhale",
      role: "Businessman, Laxmi Nagar",
    },
  },
};

const PROJECT_ALIASES: Record<string, string> = {
  "the-glass-ribbon-facade": "ramdaspeth",
  "brutalist-pavilion-villa": "dharampeth",
  "the-floating-penthouse": "manish-nagar",
  "minimalist-courtyard-estate": "abhyankar-nagar",
};

export const getAllProjects = (): ProjectData[] => {
  return Object.values(PROJECTS_DATA);
};

export const getProjectBySlug = (slug: string): ProjectData | undefined => {
  if (PROJECTS_DATA[slug]) return PROJECTS_DATA[slug];
  const aliased = PROJECT_ALIASES[slug];
  if (aliased && PROJECTS_DATA[aliased]) {
    return PROJECTS_DATA[aliased];
  }
  return undefined;
};

export const getAllProjectSlugs = (): string[] => {
  return [...Object.keys(PROJECTS_DATA), ...Object.keys(PROJECT_ALIASES)];
};

export const getRelatedProjects = (currentSlug: string, count: number = 3): ProjectData[] => {
  const currentProject = getProjectBySlug(currentSlug);
  const all = getAllProjects().filter((p) => p.slug !== currentSlug);
  
  if (!currentProject) return all.slice(0, count);

  const sameCategory = all.filter((p) => p.categoryTag === currentProject.categoryTag);
  const otherCategories = all.filter((p) => p.categoryTag !== currentProject.categoryTag);

  return [...sameCategory, ...otherCategories].slice(0, count);
};

export const getNextAndPrevProjects = (
  currentSlug: string
): { next?: ProjectData; prev?: ProjectData } => {
  const projects = getAllProjects();
  const currentIndex = projects.findIndex((p) => p.slug === currentSlug);

  if (currentIndex === -1) return {};

  const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
  const nextIndex = (currentIndex + 1) % projects.length;

  return {
    prev: projects[prevIndex],
    next: projects[nextIndex],
  };
};
