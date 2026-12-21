import BlogListClient from "@/components/BlogListClient";
import { getPublishedBlogSummaries } from "@/data/blogData";

export const dynamic = "force-dynamic";

export default function BlogPage() {
  const publishedPosts = getPublishedBlogSummaries();
  return <BlogListClient posts={publishedPosts} />;
}
