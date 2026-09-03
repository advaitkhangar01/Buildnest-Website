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
  "the-glass-ribbon-facade": {
    id: "proj-1",
    slug: "the-glass-ribbon-facade",
    title: "Contemporary Glass Facade Residence",
    subtitle: "A luxury 3-story private residence in Nagpur designed with heat-insulated glass facades and climate-smart summer cooling.",
    category: "Contemporary Villa",
    categoryTag: "bungalow",
    location: "Ramdaspeth, Nagpur",
    year: "2024",
    area: "7,800 sq ft",
    client: "Dr. Rajesh Khandelwal & Family",
    duration: "14 Months",
    services: [
      "House Architecture",
      "Glass Facade Engineering",
      "Complete Civil Construction",
      "Interior Design",
    ],
    heroImage: "/images/project_1.webp",
    galleryImages: [
      "/images/project_1.webp",
      "/images/services/architecture.webp",
      "/images/services/project_management.webp",
      "/images/project_3.webp",
    ],
    overview:
      "A modern 7,800 sq ft private residence built in Ramdaspeth, Nagpur. Fitted with double-glass heat-reflective windows and exterior sun shades, the home reduces summer heat buildup by 38% while keeping living spaces naturally illuminated and comfortable.",
    challenge:
      "Building a stylish, open glass elevation that keeps the interior cool during Nagpur's 45°C summer heat without massive AC electricity bills.",
    solution:
      "Installed double-glazed heat-reflective glass panels combined with heavy-duty aluminum frames, deep shaded roof overhangs, and cross-ventilation.",
    keyFeatures: [
      "Double-glazed glass exterior that cuts summer heat and street noise",
      "Automated sun-shading window fins for energy efficiency",
      "Triple-height glass foyer with Italian marble wall cladding",
      "Rooftop landscaped terrace garden for family gatherings",
      "Solar rooftop panel grid for backup electricity",
    ],
    specs: [
      { label: "Glass System", value: "Double-Glazed Heat-Reflective Glass" },
      { label: "Structure Frame", value: "Tata Steel & Heavy Duty Concrete Frame" },
      { label: "Green Standard", value: "Energy-Efficient Home Design" },
      { label: "Foyer Area", value: "Triple-Height Italian Marble Entry" },
      { label: "AC Power Saving", value: "38% Lower Monthly Electricity Costs" },
    ],
    architecturalHighlights: [
      "Floor-to-ceiling glass windows providing bright daylight across all living areas.",
      "Custom exterior bronze fins designed to block direct afternoon heat.",
      "Private home elevator with energy-saving backup power systems.",
    ],
    testimonial: {
      quote:
        "Buildnest delivered our family home on fixed budget and on schedule. Their construction quality and heat insulation solutions exceeded our expectations.",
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
      "/images/project_2.webp",
      "/images/services/interior.webp",
    ],
    aspectRatio: "aspect-[3/4]",
    overview:
      "A peaceful family home constructed with strong exposed concrete walls, Kota stone flooring, and teakwood panels. Designed around a central courtyard, the house stays naturally ventilated and cool during Nagpur summers.",
    challenge:
      "Building a long-lasting concrete house with zero water dampness and concealed electrical wiring built directly into solid concrete walls.",
    solution:
      "Used precision shuttering molds, high-grade UltraTech concrete, and 48-hour continuous water flood testing before finishing.",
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
      { label: "Waterproofing", value: "48-Hour Flood-Tested Guarantee" },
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

  "brutalist-pavilion-villa": {
    id: "proj-3",
    slug: "brutalist-pavilion-villa",
    title: "Wardha Road Garden House",
    subtitle: "A grand 12,000 sq ft family bungalow featuring stone pillars, shaded roof overhangs, and a private garden pool.",
    category: "Luxury Bungalow",
    categoryTag: "bungalow",
    location: "Wardha Road, Nagpur",
    year: "2024",
    area: "12,000 sq ft",
    client: "Agrawal Family",
    duration: "16 Months",
    services: [
      "Complete House Construction",
      "Structural Engineering",
      "Home Interior Design",
      "Landscape & Garden Planning",
    ],
    heroImage: "/images/project_3.webp",
    galleryImages: [
      "/images/project_3.webp",
      "/images/services/renovation.webp",
      "/images/services/construction.webp",
      "/images/project_2.webp",
    ],
    overview:
      "A spacious 12,000 sq ft bungalow built for a multi-generational family. Designed with heavy stone pillars, wide shaded balconies, and floor-to-ceiling glass windows overlooking a private swimming pool.",
    challenge:
      "Constructing 20-foot roof overhangs without center support pillars while guaranteeing total monsoon safety and wind resistance.",
    solution:
      "Engineered post-tensioned RCC beam grids anchored to heavy stone core pillars using Tata Tiscon Fe-550 steel.",
    keyFeatures: [
      "Wide 20-foot shaded roof overhangs protecting against summer sun",
      "Sunken courtyard lounge with built-in seating area",
      "Imported Italian marble flooring and custom teakwood doors",
      "Perimeter swimming pool with natural stone water cascade",
      "Private family home theater room with sound-proof wall panels",
    ],
    specs: [
      { label: "Roof Overhang", value: "20-Foot Steel & Concrete Slab" },
      { label: "Stone Work", value: "Hand-Chiseled Natural Sandstone" },
      { label: "Pool Feature", value: "Filter Swimming Pool with Waterfall" },
      { label: "Glass Windows", value: "Toughened Laminated Safety Glass" },
      { label: "Home Security", value: "Smart CCTV & Touchless Door Locks" },
    ],
    architecturalHighlights: [
      "Solid stone pillars acting as natural thermal insulation to keep rooms cool.",
      "Sunken garden seating area surrounded by water features.",
      "14-foot grand teakwood main entry door with brass handle fittings.",
    ],
    testimonial: {
      quote:
        "From plot excavation to key handover, Buildnest managed every detail with zero budget increase. Excellent engineering quality.",
      author: "Sanjay Agrawal",
      role: "Industrialist",
    },
  },

  "the-floating-penthouse": {
    id: "proj-4",
    slug: "the-floating-penthouse",
    title: "Ramdaspeth Luxury Duplex Apartment",
    subtitle: "A 4,500 sq ft duplex interior featuring backlit onyx stone walls, brass highlights, and panoramic city views.",
    category: "Home Interiors",
    categoryTag: "interiors",
    location: "Ramdaspeth, Nagpur",
    year: "2023",
    area: "4,500 sq ft",
    client: "Mehta Residence",
    duration: "7 Months",
    services: [
      "Interior Space Planning",
      "Custom Woodwork & Furniture",
      "Warm Ceiling Lighting",
      "Sound-Proofing Wall Panels",
    ],
    heroImage: "/images/project_4.webp",
    galleryImages: [
      "/images/project_4.webp",
      "/images/services/interior.webp",
      "/images/project_1.webp",
      "/images/project_3.webp",
    ],
    overview:
      "A high-end 4,500 sq ft duplex apartment designed with warm ambient ceiling lights, custom brass accents, and open living spaces framed by glass balconies overlooking Nagpur.",
    challenge:
      "Fitting heavy natural marble wall slabs and custom metal partitions on a 14th-floor apartment without putting extra weight on floor slabs.",
    solution:
      "Used lightweight honeycomb aluminum backings bonded with thin Italian marble and precision steel wall anchors.",
    keyFeatures: [
      "Backlit onyx marble feature wall in the main living hall",
      "Custom brass room dividers and ceiling trim accents",
      "Concealed high-quality ceiling speakers for family entertainment",
      "Termite-proof walk-in wardrobe suites in all bedrooms",
      "Motorized blackout curtains & touch-button lighting control",
    ],
    specs: [
      { label: "Living Wall", value: "Backlit Natural Onyx Marble Slabs" },
      { label: "Metal Trim", value: "Satin Champagne Brass Highlights" },
      { label: "Flooring", value: "Armani Grey Italian Marble Tiles" },
      { label: "Sound Proofing", value: "Veneer Acoustic Ceiling Panels" },
      { label: "Lighting", value: "Warm Dimmable LED Strip Lights" },
    ],
    architecturalHighlights: [
      "Curved spiral staircase wrapped in bronze metal finish and glass railing.",
      "Custom glass bar counter with warm LED backlight strips.",
      "Master bedroom ceiling with soft ambient night lighting.",
    ],
    testimonial: {
      quote:
        "Buildnest turned our apartment into a beautiful, comfortable home. The quality of marble fitting and woodwork is flawless.",
      author: "Vikram Mehta",
      role: "CEO, Mehta Enterprises",
    },
  },

  "minimalist-courtyard-estate": {
    id: "proj-5",
    slug: "minimalist-courtyard-estate",
    title: "Dharampeth Courtyard House",
    subtitle: "A peaceful house designed around an inner water courtyard to keep living rooms bright and naturally cool.",
    category: "Family Home",
    categoryTag: "residential",
    location: "Dharampeth, Nagpur",
    year: "2024",
    area: "9,800 sq ft",
    client: "Kulkarni Family",
    duration: "14 Months",
    services: [
      "House Architecture",
      "Civil Construction",
      "Garden Planning",
      "Interior Woodwork",
    ],
    heroImage: "/images/project_2.webp",
    galleryImages: [
      "/images/project_2.webp",
      "/images/services/architecture.webp",
      "/images/project_3.webp",
      "/images/services/renovation.webp",
    ],
    overview:
      "A modern 9,800 sq ft home built around a central private courtyard. Designed to give complete privacy from neighbors while bringing natural sunlight and fresh air into every bedroom.",
    challenge:
      "Building a bright, open house on a busy plot in Dharampeth while maintaining complete noise reduction and family privacy.",
    solution:
      "Constructed a solid stone exterior street wall with large inner glass windows facing the private central courtyard.",
    keyFeatures: [
      "Central water courtyard pool that naturally cools incoming breeze",
      "Deep louvered verandas protecting rooms from harsh sunlight",
      "Double-height living room with teakwood ceiling beams",
      "Rainwater harvesting tank for garden watering",
      "Smooth aluminum sliding windows with mosquito mesh",
    ],
    specs: [
      { label: "Home Style", value: "Courtyard Family Bungalow" },
      { label: "Structure", value: "RCC Frame with Thermal Insulation Blocks" },
      { label: "Exterior Walls", value: "Natural Sandstone Cladding" },
      { label: "Windows", value: "Double-Glazed Heat Proof Glass" },
      { label: "Garden", value: "Drip-Irrigated Private Lawn" },
    ],
    architecturalHighlights: [
      "Inner courtyard acting as a natural chimney to release warm air upward.",
      "Teakwood wooden deck extending over the central reflecting pool.",
      "Hidden storage doors seamlessly integrated into wooden wall paneling.",
    ],
    testimonial: {
      quote:
        "Buildnest gave us a quiet, light-filled home. The courtyard design keeps our house naturally cool even during hot summer months.",
      author: "Prakash Kulkarni",
      role: "Managing Partner, Kulkarni Group",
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
      "NMC & NIT Sanctions",
    ],
    heroImage: "/images/projects/office-site/img_3630.webp",
    galleryImages: [
      "/images/projects/office-site/img_3630.webp",
      "/images/projects/office-site/img_3631.webp",
      "/images/projects/office-site/img_3636.webp",
      "/images/projects/office-site/img_3637.webp",
      "/images/projects/office-site/img_3638.webp",
      "/images/project_1.webp",
      "/images/services/project_management.webp",
      "/images/services/liaisoning.webp",
    ],
    aspectRatio: "aspect-[16/11]",
    overview:
      "A bespoke 8,500 sq ft contemporary family residence and private workspace built in the expanding green corridor of Nagpur. Features open double-height family halls, landscaped courtyards, high-speed power backup, and rooftop solar grids.",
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
      { label: "Structure", value: "Tata Steel Frame & Heavy Duty RCC" },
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
};

export const getAllProjects = (): ProjectData[] => {
  return Object.values(PROJECTS_DATA);
};

export const getProjectBySlug = (slug: string): ProjectData | undefined => {
  return PROJECTS_DATA[slug];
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
