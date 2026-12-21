import Link from "next/link";
import Image from "next/image";
import AdaptiveImage from "@/components/AdaptiveImage";
import { BlogPostSummary } from "@/data/blogConstants";

interface BlogSectionProps {
  posts: BlogPostSummary[];
}

export default function BlogSection({ posts }: BlogSectionProps) {
  const featuredPosts = posts.slice(0, 3);

  return (
    <section
      id="blog"
      className="relative py-12 sm:py-16 lg:py-28 bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-bold tracking-[0.18em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              08 / Editorial &amp; Journal
            </span>
            <h2 className="section-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-text-luxury tracking-tight leading-[1.08]">
              House Building <br className="hidden sm:inline" />
              <span className="text-primary">Tips &amp; Guides.</span>
            </h2>
            <p className="text-muted-luxury text-base sm:text-lg font-normal leading-relaxed">
              Practical advice on summer cooling in Nagpur, fixed-cost complete home construction, Vastu house plans, and durable home interiors.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-text-luxury text-bg-luxury text-xs font-bold tracking-[0.14em] uppercase border border-text-luxury hover:bg-accent hover:border-accent hover:text-white transition-colors duration-200 w-fit"
          >
            Explore All Articles
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-white border border-border-luxury rounded-2xl overflow-hidden shadow-3d-sm hover:shadow-3d-md transition-shadow duration-200 h-full"
            >
              <Link href={`/blog/${post.slug}`} className="relative block overflow-hidden bg-bg-luxury">
                <AdaptiveImage
                  src={post.heroImage}
                  alt={post.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                >
                  <div className="absolute top-4 left-4 bg-text-luxury text-bg-luxury px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded-md">
                    {post.category}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/75 text-white px-2.5 py-0.5 text-[10px] font-mono tracking-wider rounded">
                    {post.readTime}
                  </div>
                </AdaptiveImage>
              </Link>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs font-mono text-muted-luxury font-medium">
                    <span>{post.publishDate}</span>
                    <span>•</span>
                    <span className="text-accent font-bold">{post.tags[0]}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-bold text-text-luxury group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm font-normal text-muted-luxury leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border-luxury/80 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-7 h-7 rounded-full overflow-hidden border border-accent/40 bg-bg-luxury">
                      <Image
                        src={post.author.avatar}
                        alt={post.author.name}
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs font-semibold text-text-luxury">{post.author.name}</span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-extrabold tracking-wider text-accent uppercase flex items-center gap-1.5"
                  >
                    Read Post
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
