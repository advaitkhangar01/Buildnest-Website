import Link from "next/link";
import Image from "next/image";
import { BlogPostSummary } from "@/data/blogConstants";

interface BlogSectionProps {
  posts: BlogPostSummary[];
}

export default function BlogSection({ posts }: BlogSectionProps) {

  return (
    <section
      id="blog"
      className="relative section-shell bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-bold tracking-[0.18em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              08 / Editorial &amp; Journal
            </span>
            <h2 className="section-heading text-[clamp(28px,3.8vw,48px)] font-extrabold text-text-luxury tracking-tight leading-[1.08]">
              House Building <br className="hidden sm:inline" />
              <span className="text-primary">Tips &amp; Guides.</span>
            </h2>
            <p className="text-muted-luxury text-[14.5px] sm:text-[16px] font-normal leading-relaxed">
              Practical advice on summer cooling in Nagpur, fixed-cost complete home construction, Vastu house plans, and durable home interiors.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-3 px-6 py-3 bg-text-luxury text-bg-luxury text-xs font-bold tracking-[0.14em] uppercase border border-text-luxury hover:bg-accent hover:border-accent hover:text-white transition-colors duration-200 w-fit shrink-0"
          >
            Explore All Articles
            <span>→</span>
          </Link>
        </div>

        <div className="mb-4 flex items-center justify-between text-xs font-mono text-muted-luxury">
          <span>Showing all {posts.length} published articles (latest first)</span>
          <span>Scroll to explore ↓</span>
        </div>

        <div className="max-h-[820px] overflow-y-auto pr-2 pb-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-white border border-border-luxury rounded-2xl overflow-hidden shadow-3d-sm hover:shadow-3d-md transition-shadow duration-200 h-full"
            >
              <Link href={`/blog/${post.slug}`} className="relative block w-full aspect-[16/10] overflow-hidden bg-bg-luxury shrink-0">
                <Image
                  src={post.heroImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-3.5 left-3.5 bg-text-luxury text-bg-luxury px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded-md z-10">
                  {post.category}
                </div>
                <div className="absolute bottom-3.5 right-3.5 bg-black/75 text-white px-2.5 py-0.5 text-[10px] font-mono tracking-wider rounded z-10">
                  {post.readTime}
                </div>
              </Link>

              <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-muted-luxury font-medium min-w-0">
                    <span className="whitespace-nowrap shrink-0">{post.publishDate}</span>
                    <span className="shrink-0">•</span>
                    <span className="text-accent font-bold truncate">{post.tags[0]}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-bold text-text-luxury group-hover:text-accent transition-colors leading-snug">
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
