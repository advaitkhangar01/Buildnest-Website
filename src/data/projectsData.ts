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
    title: "Ramteke Nagar Project",
    subtitle: "A modern 8,200 sq ft house built with strong concrete walls, teakwood fittings, and a cool internal courtyard.",
    category: "Family Home",
    categoryTag: "residential",
    location: "Ramteke Nagar, Nagpur",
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
    title: "Laxmi Nagar Custom Flat Scheme",
    subtitle: "Private urban residence designed with structural precision, high thermal efficiency, and open family living areas.",
    category: "Custom Flat Scheme",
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
      "A bespoke custom flat scheme nestled in Laxmi Nagar, designed to maximize internal space and family comfort while utilizing premium stone finishes and durable construction methods.",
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

  "ashirwad-nagar": {
    id: "proj-ashirwad-nagar",
    slug: "ashirwad-nagar",
    title: "Ashirwad Nagar Modern G+2 Residence",
    subtitle: "A sleek contemporary G+2 elevation featuring curved charcoal slab bands, recessed LED cove lighting, and double-height glazing.",
    category: "Contemporary Residence",
    categoryTag: "residential",
    location: "Ashirwad Nagar, Nagpur",
    year: "2025",
    area: "4,200 sq ft",
    client: "Deshmukh Family",
    duration: "11 Months",
    services: [
      "3D Elevation Design",
      "Architectural Planning",
      "Turnkey Civil Construction",
      "Exterior Lighting Design",
    ],
    heroImage: "/images/projects/ashirwad-nagar/elevation.webp",
    galleryImages: [
      "/images/projects/ashirwad-nagar/elevation.webp",
    ],
    overview:
      "Designed for an urban residential plot in Ashirwad Nagar, Nagpur, this G+2 residence pairs fluid curved slab profiles with crisp white and charcoal-grey finishes. Warm recessed linear LED coves trace the cantilevered balconies and terrace pergola, creating an unmistakable evening street presence.",
    challenge:
      "Maximizing covered parking, natural daylight, and generous balcony sit-outs on a compact urban frontage without feeling boxy.",
    solution:
      "Integrated a stone-clad ground-floor parking arch with an exterior staircase, stacked glass-railing balconies, and double-height corner glazing.",
    keyFeatures: [
      "Curved cantilevered RCC slab edges with recessed warm LED strip coves",
      "Double-height vertical glazing bringing daylight into living and stair zones",
      "Toughened glass balcony balustrades with stainless steel handrails",
      "Stone-textured ground parking portal and illuminated planter boundary wall",
      "Covered terrace lounge with wooden soffit ceiling and ambient spotlights",
    ],
    specs: [
      { label: "Elevation Style", value: "Contemporary Curved Modernism" },
      { label: "Structure", value: "G+2 RCC Frame with Seismic Zone III Compliance" },
      { label: "Balustrades", value: "12mm Toughened Clear Glass & SS 304 Fittings" },
      { label: "Exterior Finish", value: "Weather-Shield Elastomeric Paint & Stone Cladding" },
      { label: "Lighting", value: "IP65 Concealed Linear LED Cove & Spot Fixtures" },
    ],
    architecturalHighlights: [
      "Continuous perimeter LED cove lines accentuating the chamfered slab geometry.",
      "Sculpted compound wall with recessed stone planter niche and backlit foliage.",
      "Seamless indoor-outdoor balcony flow with timber-toned soffit ceilings.",
    ],
  },

  "jaitala": {
    id: "proj-jaitala",
    slug: "jaitala",
    title: "Jaitala Stilt + 3 Urban Residence",
    subtitle: "A bold stilt-plus-three residential elevation combining exposed brick masonry, textured concrete frames, and vertical louvers.",
    category: "Urban Residence",
    categoryTag: "residential",
    location: "Jaitala, Nagpur",
    year: "2025",
    area: "5,100 sq ft",
    client: "Thakare Family",
    duration: "12 Months",
    services: [
      "3D Elevation Design",
      "Structural Engineering",
      "Civil Construction",
      "Facade Detailing",
    ],
    heroImage: "/images/projects/jaitala/elevation.webp",
    galleryImages: [
      "/images/projects/jaitala/elevation.webp",
    ],
    overview:
      "Located in Jaitala, Nagpur, this stilt-plus-three residential building balances raw material warmth with sharp geometric framing. Exposed red-brick accents sit inside a grey textured concrete shell, punctuated by a projecting white portal frame and vertical privacy louvers.",
    challenge:
      "Providing full ground-level stilt parking while keeping the upper three residential levels visually cohesive, shaded, and airy.",
    solution:
      "Anchored the upper floors with a cantilevered white L-frame across the middle tier, paired with deep recessed balconies and timber-clad ceilings.",
    keyFeatures: [
      "Dedicated stilt-level covered parking with wide column-free turning bays",
      "Exposed clay-brick cladding contrasted against grey textured plaster",
      "Cantilevered white portal frame with vertical aluminum privacy fins",
      "Large blue-tinted heat-reflective corner windows across all three floors",
      "Matching brick-and-concrete compound wall with custom laser-cut gate",
    ],
    specs: [
      { label: "Configuration", value: "Stilt Parking + 3 Residential Floors" },
      { label: "Facade Cladding", value: "Wire-Cut Clay Brick Tiles & Textured Grit" },
      { label: "Glazing", value: "Toughened Solar-Control Glass in Charcoal Frames" },
      { label: "Soffit Finish", value: "Weatherproof WPC Timber-Look Ceilings" },
      { label: "Waterproofing", value: "14-Day Terrace & Balcony Ponding Tested" },
    ],
    architecturalHighlights: [
      "Asymmetric white framing band unifying the three residential levels.",
      "Deep recessed balconies protecting interiors from harsh afternoon glare.",
      "Warm recessed ceiling downlights illuminating each entry lobby.",
    ],
  },

  "govt-press-society-dhaba": {
    id: "proj-govt-press-dhaba",
    slug: "govt-press-society-dhaba",
    title: "Govt. Press Society Corner Mixed-Use",
    subtitle: "A landmark corner commercial-cum-residential building in Dhaba featuring a double-aspect glass showroom and landscaped upper terraces.",
    category: "Mixed-Use Building",
    categoryTag: "commercial",
    location: "Govt. Press Society, Dhaba, Nagpur",
    year: "2025",
    area: "7,400 sq ft",
    client: "Bhandarkar Associates",
    duration: "14 Months",
    services: [
      "Commercial & Residential Architecture",
      "3D Elevation Design",
      "Turnkey Construction",
      "Landscape Terrace Design",
    ],
    heroImage: "/images/projects/govt-press-society-dhaba/elevation-v2.webp",
    galleryImages: [
      "/images/projects/govt-press-society-dhaba/elevation-v2.webp",
    ],
    overview:
      "Positioned on a prominent corner plot in Government Press Society, Dhaba, Nagpur, this multi-storey building integrates a high-visibility ground-floor retail showroom with spacious residential levels and a pergola-shaded rooftop garden above.",
    challenge:
      "Separating commercial storefront footfall on the ground floor from private residential entrances while maximizing corner street appeal.",
    solution:
      "Designed a full-height stone-framed glass showroom at the corner junction, flanked by dual gated residential entries and cantilevered upper box balconies.",
    keyFeatures: [
      "Corner double-frontage glass retail showroom with travertine stone piers",
      "Projecting white box balconies with planter beds and warm metal railings",
      "Perforated geometric jaali screens and vertical fins for passive cooling",
      "Rooftop terrace garden topped by a modern slatted pergola canopy",
      "Dual street-side gates separating service and residential access",
    ],
    specs: [
      { label: "Building Type", value: "Ground Commercial + 2 Residential Floors + Terrace" },
      { label: "Showroom Glazing", value: "12mm Toughened Frameless Spider/Patch Glass" },
      { label: "Exterior Cladding", value: "Natural Travertine Stone & Textured Grey Coat" },
      { label: "Shading Elements", value: "CNC Jaali Panels & Louvered Pergola" },
      { label: "Approvals", value: "NMC & NIT Compliant Corner Setbacks" },
    ],
    architecturalHighlights: [
      "Interlocking volumetric boxes creating deep shaded sit-outs on both facades.",
      "Integrated planter troughs bringing greenery to every upper level.",
      "Warm timber soffits softening the crisp grey architectural massing.",
    ],
  },

  "new-amar-nagar": {
    id: "proj-new-amar-nagar",
    slug: "new-amar-nagar",
    title: "New Amar Nagar Sculptural Villa",
    subtitle: "An iconic geometric residence with angled trapezoidal frames, slatted timber ceilings, and a cantilevered exterior staircase.",
    category: "Luxury Villa",
    categoryTag: "bungalow",
    location: "New Amar Nagar, Nagpur",
    year: "2025",
    area: "4,600 sq ft",
    client: "Raut Family",
    duration: "11 Months",
    services: [
      "Bespoke Elevation Design",
      "Architectural Blueprints",
      "Structural Engineering",
      "Turnkey Construction",
    ],
    heroImage: "/images/projects/new-amar-nagar/elevation.webp",
    galleryImages: [
      "/images/projects/new-amar-nagar/elevation.webp",
    ],
    overview:
      "A showstopping modern residence in New Amar Nagar, Nagpur, defined by bold trapezoidal portal frames that wrap the first-floor balcony and rooftop terrace. Slatted cedar-toned ceilings with concealed LED perimeter lighting glow warmly against crisp white plaster and natural stone cladding.",
    challenge:
      "Executing dramatic angled cantilevers and a floating exterior staircase without compromising structural rigidity or waterproofing.",
    solution:
      "Engineered post-tensioned edge beams and concealed steel-reinforced cantilevers, paired with precision WPC timber ceiling battens.",
    keyFeatures: [
      "Signature angled white & charcoal trapezoidal facade frames",
      "Slatted timber-batten soffit ceilings with warm perimeter LED strips",
      "Floating cantilevered exterior staircase with stainless steel railings",
      "Full-width glass balcony with integrated cascading planter box",
      "Coordinated geometric boundary wall and custom vertical-bar gate",
    ],
    specs: [
      { label: "Design Language", value: "Sculptural Neo-Modernist Geometry" },
      { label: "Cantilever System", value: "High-Grade Fe-550D Reinforced RCC" },
      { label: "Ceiling Battens", value: "UV-Resistant Exterior WPC Timber Louvers" },
      { label: "Wall Cladding", value: "Natural Beige Stone & Matte Charcoal Coat" },
      { label: "Lighting", value: "Warm 3000K Architectural Up/Down Washers" },
    ],
    architecturalHighlights: [
      "Trapezoidal terrace canopy framing sky views with recessed strip lighting.",
      "Floating stair treads creating a light, sculptural side profile.",
      "Matching angled motif carried seamlessly into the front compound wall.",
    ],
  },

  "koradi": {
    id: "proj-koradi",
    slug: "koradi",
    title: "Koradi Corner Commercial & Residences",
    subtitle: "A curved corner mixed-use development in Koradi pairing a ground-floor retail arcade with rounded wood-soffit balconies.",
    category: "Mixed-Use Building",
    categoryTag: "commercial",
    location: "Koradi, Nagpur",
    year: "2025",
    area: "8,100 sq ft",
    client: "Meshram Developers",
    duration: "15 Months",
    services: [
      "Commercial & Residential Planning",
      "3D Elevation Design",
      "Turnkey Construction",
      "Exterior Cladding & Lighting",
    ],
    heroImage: "/images/projects/koradi/elevation.webp",
    galleryImages: [
      "/images/projects/koradi/elevation.webp",
    ],
    overview:
      "Strategically designed for a two-road corner site in Koradi, Nagpur, this mixed-use building pairs a vibrant ground-floor retail frontage with two spacious residential floors and a curved rooftop terrace lounge. Smooth rounded slab corners and a full-height wood-clad vertical spine tie the entire facade together.",
    challenge:
      "Creating a unified architectural identity for a corner plot housing both high-street retail storefronts and private family apartments.",
    solution:
      "Anchored the building with a sweeping vertical timber-and-jaali tower element while wrapping upper floors in continuous curved balconies with glass railings.",
    keyFeatures: [
      "Triple-bay ground-floor commercial showroom with illuminated signage fascia",
      "Smoothly curved white balcony slabs with embedded horizontal LED strips",
      "Full-height wood-textured vertical spine with laser-cut CNC jaali insert",
      "Slatted timber balcony ceilings with recessed linear cove lighting",
      "Rooftop pergola terrace with glass balustrades and side parking entry",
    ],
    specs: [
      { label: "Configuration", value: "Ground Retail + 2 Residential Floors + Terrace" },
      { label: "Vertical Spine", value: "HPL Wood-Grain Cladding & Laser-Cut Metal Jaali" },
      { label: "Balcony Railings", value: "12mm Toughened Clear Glass with SS Spigots" },
      { label: "Storefront", value: "Anodized Aluminum & Toughened Display Glass" },
      { label: "Boundary Wall", value: "Curved Niche Wall with Architectural Uplighting" },
    ],
    architecturalHighlights: [
      "Rounded corner geometry softening the building mass from both approach roads.",
      "Warm timber soffits and linear LED coves creating a hospitality-grade evening glow.",
      "Dedicated side-street vehicular entry keeping the retail frontage pedestrian-friendly.",
    ],
  },

  "manewada-square": {
    id: "proj-manewada-square",
    slug: "manewada-square",
    title: "Manewada Square Curved Facade Home",
    subtitle: "A distinctive rounded-corner residential elevation featuring sweeping cylindrical balconies, warm stone piers, and CNC-cut screens.",
    category: "Contemporary Villa",
    categoryTag: "bungalow",
    location: "Manewada Square, Nagpur",
    year: "2025",
    area: "4,400 sq ft",
    client: "Wankhede Family",
    duration: "11 Months",
    services: [
      "3D Elevation Design",
      "Architectural Planning",
      "Civil Construction",
      "Custom Metalwork & Cladding",
    ],
    heroImage: "/images/projects/manewada-square/elevation.webp",
    galleryImages: [
      "/images/projects/manewada-square/elevation.webp",
    ],
    overview:
      "Standing out in Manewada Square, Nagpur, this contemporary family home embraces organic curved geometry. Sweeping cylindrical balcony slabs, horizontal timber cladding, and a natural split-stone central pier are balanced by an artistic white CNC-cut side screen.",
    challenge:
      "Forming smooth, accurate curved RCC slabs and matching custom-bent railings on a mid-sized residential plot.",
    solution:
      "Used CNC-cut plywood formwork templates for the curved beams and paired them with custom-fabricated radial metal balustrades.",
    keyFeatures: [
      "Sweeping curved RCC balcony and roof parapet with earth-toned band",
      "Natural split-face stone cladding on central structural pier with warm sconces",
      "Curved horizontal timber-plank window surrounds and soffit ceilings",
      "Artistic white laser-cut CNC privacy screen framing the side terrace",
      "Circular rooftop terrace lounge with vertical architectural fins",
    ],
    specs: [
      { label: "Elevation Form", value: "Curvilinear Contemporary Residence" },
      { label: "Stonework", value: "Natural Split-Face Quartzite Wall Cladding" },
      { label: "Privacy Screen", value: "Powder-Coated CNC Laser-Cut MS Jali" },
      { label: "Wood Accents", value: "Exterior-Grade Teak-Tone HPL & WPC Planks" },
      { label: "Compound Wall", value: "Arched White Wall with Integrated Planter Box" },
    ],
    architecturalHighlights: [
      "Graceful curved facade profile maximizing panoramic street views.",
      "Balanced interplay of white plaster, warm wood tones, and textured stone.",
      "Custom radial railing design echoing the arched boundary wall cutout.",
    ],
  },

  "uday-nagar": {
    id: "proj-uday-nagar",
    slug: "uday-nagar",
    title: "Uday Nagar Jaali Tower Residence",
    subtitle: "A stilt-plus-three modern home anchored by a central 3D geometric jaali tower, cantilevered wood frame, and vertical metal fins.",
    category: "Modern Residence",
    categoryTag: "residential",
    location: "Uday Nagar, Nagpur",
    year: "2025",
    area: "5,300 sq ft",
    client: "Gadkari Family",
    duration: "12 Months",
    services: [
      "3D Elevation Design",
      "Structural Engineering",
      "Turnkey Construction",
      "Custom Facade Fabrication",
    ],
    heroImage: "/images/projects/uday-nagar/elevation.webp",
    galleryImages: [
      "/images/projects/uday-nagar/elevation.webp",
    ],
    overview:
      "Located in Uday Nagar, Nagpur, this stilt-plus-three residence makes a commanding architectural statement with its central charcoal-grey tower housing an intricate 3D geometric copper-terracotta jaali screen. Flanking glass balconies, vertical metal fins, and a cantilevered wood-clad L-frame complete the composition.",
    challenge:
      "Integrating natural stair-core ventilation and privacy at the center of the facade while creating a signature modern identity.",
    solution:
      "Framed the central stairwell in a backlit 3D geometric jaali screen that filters harsh sunlight into patterned shadows while keeping the interior cool.",
    keyFeatures: [
      "Central 3D geometric copper-terracotta jaali tower with perimeter backlighting",
      "Cantilevered wood-textured L-shaped frame wrapping the first-floor balcony",
      "Full-height vertical charcoal metal fins adding rhythm and solar shading",
      "Stilt-level covered parking with travertine-clad entry lobby",
      "Slatted timber soffit ceilings with crisp linear LED cove strips",
    ],
    specs: [
      { label: "Configuration", value: "Stilt Parking + 3 Residential Levels" },
      { label: "Feature Screen", value: "3D Cast-Aluminum / GRC Geometric Jaali" },
      { label: "Wood Cladding", value: "Exterior High-Pressure Laminate (HPL) Panels" },
      { label: "Balcony Railings", value: "12mm Toughened Glass with Integrated Planters" },
      { label: "Waterproofing", value: "14-Day Ponding Tested Terrace & Wet Areas" },
    ],
    architecturalHighlights: [
      "3D geometric jaali centerpiece acting as both passive ventilator and focal art.",
      "Warm wood-clad L-frame contrasting cleanly against charcoal and white massing.",
      "Integrated balcony planter box bringing lush greenery to the facade.",
    ],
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
