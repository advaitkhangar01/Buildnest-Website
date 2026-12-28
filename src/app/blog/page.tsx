import type { Metadata } from "next";
import BlogListClient from "@/components/BlogListClient";
import { getPublishedBlogSummaries } from "@/data/blogData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "House Building Tips & Architectural Journal | Buildnest",
  description:
    "Practical guides on summer cooling in Nagpur, fixed-cost house building, Vastu floor plans, structural engineering, and durable home interiors.",
  path: "/blog",
});

export const dynamic = "force-dynamic";

export default function BlogPage() {
  const publishedPosts = getPublishedBlogSummaries();
  return <BlogListClient posts={publishedPosts} />;
}
