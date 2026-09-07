export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogContentBlock {
  type: "paragraph" | "heading" | "quote" | "list" | "callout" | "image";
  text?: string;
  items?: string[];
  caption?: string;
  imageSrc?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  categoryTag: "architecture" | "interiors" | "sustainability" | "construction" | "technology";
  readTime: string;
  publishDate: string;
  author: BlogAuthor;
  heroImage: string;
  tags: string[];
  featured?: boolean;
  content: BlogContentBlock[];
}

export const BLOG_CATEGORIES = [
  { label: "All Articles", value: "all" },
  { label: "House Architecture", value: "architecture" },
  { label: "Home Interiors", value: "interiors" },
  { label: "Summer Cooling & Vastu", value: "sustainability" },
  { label: "Complete House Construction", value: "construction" },
  { label: "Building Tech & Quality", value: "technology" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "sustainable-passive-cooling-in-modern-villas",
    title: "How to Keep Your Nagpur Home Cool in Summer Without High AC Bills",
    subtitle: "Smart house orientation, courtyard ventilation, and roof overhangs designed for Nagpur's hot climate.",
    excerpt: "Discover how custom family homes in Nagpur combine central courtyards and shaded windows to naturally lower indoor temperatures by up to 6°C.",
    category: "Summer Cooling & Vastu",
    categoryTag: "sustainability",
    readTime: "6 min read",
    publishDate: "October 14, 2024",
    featured: true,
    author: {
      name: "Rohan Shahoo",
      role: "Principal Architect & Founder",
      avatar: "/images/blog/about_detail.webp",
    },
    heroImage: "/images/blog/project_2.webp",
    tags: ["Summer Cooling", "Nagpur Homes", "Vastu House Plans", "Energy Saving"],
    content: [
      {
        type: "paragraph",
        text: "In hot cities like Nagpur where summer temperatures cross 45°C, relying solely on air conditioners leads to high electricity bills. Good house architecture uses smart layout design to keep rooms naturally cool.",
      },
      {
        type: "callout",
        text: "Key Fact: Adding a central water courtyard and deep shaded balconies naturally cools your home's air by up to 6°C without any AC.",
      },
      {
        type: "heading",
        text: "1. The Power of the Central Courtyard (Chowk)",
        },
      {
        type: "paragraph",
        text: "Traditional Indian homes always had a central open courtyard. In modern home design, we use central water mirrors and roof vents so hot air escapes upward while cool air enters from garden windows.",
      },
      {
        type: "image",
        imageSrc: "/images/blog/project_3.webp",
        caption: "A central water courtyard naturally cooling a family bungalow in Nagpur.",
      },
      {
        type: "heading",
        text: "2. Shaded Roof Overhangs & Double-Glazed Glass",
      },
      {
        type: "paragraph",
        text: "By extending roof overhangs over south-facing windows and using double-glazed glass, direct sunlight is blocked while rooms stay bright with natural light.",
      },
      {
        type: "quote",
        text: "A well-designed home keeps your family cool in summer, safe in monsoons, and warm in winter.",
      },
      {
        type: "heading",
        text: "3. Top Building Materials for Summer Protection",
      },
      {
        type: "list",
        items: [
          "Autoclaved aerated concrete (AAC) blocks for heat insulation.",
          "Custom aluminum exterior sun louvers on south-facing windows.",
          "Rainwater harvesting channels connected to underground storage tanks.",
          "Natural Kota stone and marble flooring that stays cool to walk on.",
        ],
      },
    ],
  },
  {
    id: "blog-2",
    slug: "evolution-of-concrete-in-luxury-estates",
    title: "Why Exposed Concrete & Teakwood Make Durable Family Homes",
    subtitle: "How strong concrete structures and seasoned teakwood create crack-free, zero-maintenance homes.",
    excerpt: "Learn why high-strength concrete walls and water-tested foundations ensure your home lasts for 50+ years without repairs.",
    category: "House Architecture",
    categoryTag: "architecture",
    readTime: "5 min read",
    publishDate: "November 02, 2024",
    featured: false,
    author: {
      name: "Advait Khangar",
      role: "Lead Structural Engineer",
      avatar: "/images/blog/hero_bg.webp",
    },
    heroImage: "/images/blog/project_3.webp",
    tags: ["Durable Construction", "Kamdhenu Steel", "Teakwood Fittings", "Home Design"],
    content: [
      {
        type: "paragraph",
        text: "Concrete is the backbone of any strong family house. When poured with certified UltraTech & Ambuja cement and Kamdhenu / Fortune ISI Mark steel, concrete walls provide solid structural safety for generations.",
      },
      {
        type: "heading",
        text: "Smooth Finished Concrete & Teakwood Detailing",
      },
      {
        type: "paragraph",
        text: "By using smooth shuttering molds and self-compacting concrete, walls come out clean and straight. Pairing concrete walls with warm teakwood doors brings elegance and natural warmth into every living hall.",
      },
      {
        type: "callout",
        text: "Construction Tip: High-strength steel rebar allows wide open living rooms up to 30 feet without any center columns blocking your view.",
      },
      {
        type: "quote",
        text: "When a house is built with structural precision, it requires zero major maintenance for decades.",
      },
    ],
  },
  {
    id: "blog-3",
    slug: "turnkey-construction-vs-fragmented-contracting",
    title: "Why Fixed-Cost Single-Contract Construction is Safer Than Hiring Local Mistris",
    subtitle: "How 1 single contract protects you from builder budget escalations, delay excuses, and material theft.",
    excerpt: "A direct comparison of budget overruns, timeline delays, and material quality when choosing single-contract house building vs separate contractors.",
    category: "Complete House Construction",
    categoryTag: "construction",
    readTime: "7 min read",
    publishDate: "December 18, 2024",
    featured: true,
    author: {
      name: "Rohan Shahoo",
      role: "Principal Architect & Founder",
      avatar: "/images/blog/about_detail.webp",
    },
    heroImage: "/images/blog/project_1.webp",
    tags: ["Home Construction", "Fixed Price Contract", "Zero Overrun", "Nagpur Homes"],
    content: [
      {
        type: "paragraph",
        text: "Building a home in Nagpur requires coordinating dozens of workers—masons, plumbers, electricians, painters, and carpenters.",
      },
      {
        type: "heading",
        text: "The Problem with Separate Local Contractors",
      },
      {
        type: "paragraph",
        text: "When you hire separate contractors, they blame each other when delays occur. Masons blame plumbers, plumbers blame electricians, and you end up paying 20% to 30% more than your original budget.",
      },
      {
        type: "heading",
        text: "The Buildnest Fixed-Price Construction Advantage",
      },
      {
        type: "list",
        items: [
          "Single architect contact from floor plans to key handover.",
          "100% Locked budget contract with 0 hidden escalation fees.",
          "Written possession date with daily delay penalty protection.",
          "50+ multi-stage quality checks with material test bills provided.",
        ],
      },
      {
        type: "quote",
        text: "Complete single-contract house building gives you total peace of mind—your home is built on time and on budget without daily site stress.",
      },
    ],
  },
  {
    id: "blog-4",
    slug: "concealed-lighting-and-tactile-interior-sanctuaries",
    title: "Warm Ceiling Lighting & Italian Marble Tips for Home Interiors",
    subtitle: "Simple interior design secrets to make your living room and bedrooms feel spacious, warm, and elegant.",
    excerpt: "How warm indirect lighting, modular kitchens, and Italian marble flooring transform your home into a relaxing space.",
    category: "Home Interiors",
    categoryTag: "interiors",
    readTime: "4 min read",
    publishDate: "January 10, 2025",
    featured: false,
    author: {
      name: "Advait Khangar",
      role: "Interior Design Director",
      avatar: "/images/blog/about_detail.webp",
    },
    heroImage: "/images/blog/project_4.webp",
    tags: ["Home Interiors", "Warm Lighting", "Italian Marble", "Modular Kitchen"],
    content: [
      {
        type: "paragraph",
        text: "Lighting changes the whole look of your house. Instead of bright harsh tubelights, modern home interiors use warm concealed ceiling LED strip lights (2700K to 3000K warm yellow) that feel soft on the eyes.",
      },
      {
        type: "heading",
        text: "Combining Italian Marble & Termite-Proof Woodwork",
      },
      {
        type: "paragraph",
        text: "Pairing polished Italian marble floors with termite-proof teakwood wardrobes creates a clean, luxurious look that is easy to sweep and maintain.",
      },
      {
        type: "callout",
        text: "Interior Rule: Avoid harsh white light bulbs in bedrooms. Use warm indirect lighting hidden behind ceiling coves.",
      },
    ],
  },
  {
    id: "blog-5",
    slug: "building-information-modeling-bim-in-custom-homes",
    title: "How 3D Elevation & Floor Plan Previews Prevent Construction Mistakes",
    subtitle: "Seeing your house in realistic 3D before building prevents costly structural changes on site.",
    excerpt: "Discover how 3D digital blueprints detect pipe and beam clashes before concrete is poured, saving money and time.",
    category: "Building Tech & Quality",
    categoryTag: "technology",
    readTime: "6 min read",
    publishDate: "February 05, 2025",
    featured: false,
    author: {
      name: "Rohan Shahoo",
      role: "Principal Architect & Founder",
      avatar: "/images/blog/about_detail.webp",
    },
    heroImage: "/images/blog/architecture.webp",
    tags: ["3D Home Design", "Building Plans", "NMC/NIT/MRDA Sanctions", "Quality Check"],
    content: [
      {
        type: "paragraph",
        text: "In traditional construction, homeowners only see how their house looks after brick walls are built—making changes expensive.",
      },
      {
        type: "heading",
        text: "Realistic 3D Previews Before Work Starts",
      },
      {
        type: "paragraph",
        text: "At Buildnest, we create complete 3D digital models of your house elevation, room layouts, and furniture placement. You see exactly how your home will look before a single brick is laid.",
      },
      {
        type: "callout",
        text: "Benefit: 3D planning ensures plumbing pipes and electric conduits never clash with structural beams, saving time and money.",
      },
    ],
  },
];

export const getAllBlogPosts = (): BlogPost[] => {
  return BLOG_POSTS;
};

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return BLOG_POSTS.find((p) => p.slug === slug);
};

export const getRelatedBlogPosts = (currentSlug: string, count: number = 3): BlogPost[] => {
  const current = getBlogPostBySlug(currentSlug);
  const all = getAllBlogPosts().filter((p) => p.slug !== currentSlug);

  if (!current) return all.slice(0, count);

  const sameCat = all.filter((p) => p.categoryTag === current.categoryTag);
  const otherCat = all.filter((p) => p.categoryTag !== current.categoryTag);

  return [...sameCat, ...otherCat].slice(0, count);
};

export const getRelatedPosts = getRelatedBlogPosts;
