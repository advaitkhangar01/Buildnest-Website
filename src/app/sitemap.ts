import { MetadataRoute } from "next";
import { PROJECTS_DATA } from "@/data/projectsData";
import { getPublishedBlogPosts } from "@/data/blogData";
import { LEGAL_PAGES } from "@/data/legalData";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://buildnestnagpur.com";

  // Static public marketing and service routes
  const staticPaths = [
    "",
    "/about",
    "/contact",
    "/services",
    "/projects",
    "/blog",
    "/architects-in-nagpur",
    "/architecture",
    "/interior-design",
    "/residential-construction",
    "/villa-design",
  ];

  const staticUrls = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  // Legal and compliance routes
  const legalUrls = LEGAL_PAGES.map((page) => ({
    url: `${baseUrl}${page.href}`,
    lastModified: new Date("2026-12-28T00:00:00.000Z"),
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  // Dynamic projects routes
  const projectUrls = Object.keys(PROJECTS_DATA).map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic blogs routes (only currently published posts)
  const blogUrls = getPublishedBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishDateISO),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticUrls, ...legalUrls, ...projectUrls, ...blogUrls];
}
