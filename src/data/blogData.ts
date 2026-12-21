import rawGeneratedBlogs from "@/data/generatedBlogs.json";
import {
  BLOG_CATEGORIES,
  type BlogAuthor,
  type BlogContentBlock,
  type BlogPost,
  type BlogPostSummary,
} from "@/data/blogConstants";

export {
  BLOG_CATEGORIES,
  type BlogAuthor,
  type BlogContentBlock,
  type BlogPost,
  type BlogPostSummary,
};

export const BLOG_POSTS: BlogPost[] = rawGeneratedBlogs as BlogPost[];

/**
 * Returns today's calendar date in IST (Asia/Kolkata) formatted as YYYY-MM-DD.
 */
export function getTodayIST(now: Date = new Date()): string {
  return now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

/**
 * Returns true if the post's scheduled publishDateISO is on or before today (IST).
 */
export function isBlogPostPublished(post: BlogPost, now: Date = new Date()): boolean {
  return post.publishDateISO <= getTodayIST(now);
}

/**
 * Returns all currently published blog posts sorted newest-first.
 */
export const getPublishedBlogPosts = (now: Date = new Date()): BlogPost[] => {
  const todayIST = getTodayIST(now);
  return BLOG_POSTS.filter((post) => post.publishDateISO <= todayIST).sort((a, b) =>
    b.publishDateISO.localeCompare(a.publishDateISO)
  );
};

/**
 * Returns lightweight blog post summaries (without full content blocks) for list/card views.
 */
export const getPublishedBlogSummaries = (now: Date = new Date()): BlogPostSummary[] => {
  return getPublishedBlogPosts(now).map(
    ({
      id,
      slug,
      title,
      subtitle,
      excerpt,
      category,
      categoryTag,
      readTime,
      publishDate,
      publishDateISO,
      author,
      heroImage,
      tags,
      featured,
    }) => ({
      id,
      slug,
      title,
      subtitle,
      excerpt,
      category,
      categoryTag,
      readTime,
      publishDate,
      publishDateISO,
      author,
      heroImage,
      tags,
      featured,
    })
  );
};

export const getAllBlogPosts = (): BlogPost[] => {
  return getPublishedBlogPosts();
};

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  const todayIST = getTodayIST();
  return BLOG_POSTS.find((p) => p.slug === slug && p.publishDateISO <= todayIST);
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
