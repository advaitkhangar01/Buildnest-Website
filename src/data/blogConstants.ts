export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogContentBlock {
  type: "paragraph" | "heading" | "quote" | "list" | "callout" | "image" | "table";
  text?: string;
  items?: string[];
  caption?: string;
  imageSrc?: string;
  headers?: string[];
  rows?: string[][];
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  categoryTag: "architecture" | "interiors" | "sustainability" | "construction" | "technology";
  readTime: string;
  publishDate: string;
  publishDateISO: string;
  author: BlogAuthor;
  heroImage: string;
  tags: string[];
  featured?: boolean;
}

export interface BlogPost extends BlogPostSummary {
  searchIntent?: string;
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
