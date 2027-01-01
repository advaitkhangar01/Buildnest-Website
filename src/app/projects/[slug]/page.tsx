import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdaptiveImage from "@/components/AdaptiveImage";
import ProjectDetailGallery from "@/components/ProjectDetailGallery";
import {
  getProjectBySlug,
  getNextAndPrevProjects,
  getAllProjectSlugs,
} from "@/data/projectsData";

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const description = `${project.subtitle} Explore the design overview, challenges, solutions, specifications, and details of this ${project.category.toLowerCase()} located in ${project.location}.`;
  const ogImage = project.heroImage || "/images/logo_transparent.png";

  return {
    title: `${project.title} | Projects by Buildnest in Nagpur`,
    description,
    keywords: [
      project.title,
      project.category,
      project.location,
      "Buildnest Projects",
      "Nagpur Architecture",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | Projects by Buildnest in Nagpur`,
      description,
      url: canonicalUrl,
      siteName: "Buildnest",
      images: [{ url: ogImage, alt: project.title }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Projects by Buildnest in Nagpur`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { next, prev } = getNextAndPrevProjects(slug);
  const additionalGalleryImages = project.galleryImages.filter(
    (img) => img !== project.heroImage
  );

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.subtitle,
    image: `https://buildnestnagpur.com${project.heroImage}`,
    author: {
      "@type": "Architect",
      name: "Buildnest",
      url: "https://buildnestnagpur.com",
    },
    locationCreated: {
      "@type": "Place",
      name: project.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nagpur",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    dateCreated: project.year,
    provider: {
      "@type": "LocalBusiness",
      name: "Buildnest",
      telephone: "+919424708016",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <Navbar />

      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px]">
        {/* SECTION 1: Architectural Monograph Hero & Ratio-Adaptive Visual Showcase */}
        <section className="relative py-10 sm:py-14 lg:py-16 border-b border-border-luxury/70 overflow-hidden">
          <div className="absolute inset-0 blueprint-grid pointer-events-none" />

          <div className="container-shell relative z-10">
            {/* Breadcrumb & Quick Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-border-luxury/70">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-luxury uppercase tracking-[0.12em]"
              >
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/projects" className="hover:text-accent transition-colors">
                  Projects
                </Link>
                <span>/</span>
                <span className="text-text-luxury">{project.category}</span>
              </nav>

              <Link
                href="/projects"
                className="text-xs font-bold uppercase tracking-[0.14em] text-text-luxury hover:text-accent transition-colors flex items-center gap-2"
              >
                ← All Completed Projects
              </Link>
            </div>

            {/* Split Editorial Monograph */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Sticky Dossier */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-accent/10 text-accent text-[11px] font-bold uppercase tracking-[0.14em]">
                    {project.category}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-white border border-border-luxury text-text-luxury text-[11px] font-bold uppercase tracking-[0.14em]">
                    Completed {project.year}
                  </span>
                </div>

                <h1 className="section-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-text-luxury leading-[1.1]">
                  {project.title}
                </h1>

                <p className="text-sm sm:text-base text-muted-luxury leading-relaxed">
                  {project.subtitle}
                </p>

                {/* Key Project Facts */}
                <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-white border border-border-luxury shadow-3d-sm">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-luxury">
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-text-luxury">
                      {project.location}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-luxury">
                      Built-Up Area
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-text-luxury">
                      {project.area}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-luxury">
                      Client
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-text-luxury">
                      {project.client}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-luxury">
                      Duration
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-text-luxury">
                      {project.duration}
                    </span>
                  </div>
                </div>

                {/* Delivered Scope */}
                <div className="space-y-2.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted-luxury">
                    Scope Delivered
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-border-luxury text-xs font-semibold text-text-luxury"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="px-6 py-3.5 rounded-full bg-text-luxury text-bg-luxury text-xs font-bold uppercase tracking-[0.14em] hover:bg-accent transition-colors shadow-sm"
                  >
                    Commission Similar Project →
                  </Link>
                  <a
                    href="#specifications"
                    className="px-5 py-3.5 rounded-full bg-white border border-border-luxury text-text-luxury text-xs font-bold uppercase tracking-[0.14em] hover:border-text-luxury transition-colors"
                  >
                    Engineering Dossier
                  </a>
                </div>
              </div>

              {/* Right Ratio-Adaptive Visual Showcase */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-2xl bg-white border border-border-luxury p-2.5 sm:p-3.5 shadow-3d-md">
                  <div className="rounded-xl overflow-hidden bg-bg-luxury">
                    <AdaptiveImage
                      src={project.heroImage}
                      alt={project.title}
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                  <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-4 text-xs text-muted-luxury">
                    <span className="font-semibold text-text-luxury">
                      Primary Architectural Elevation
                    </span>
                    <span className="uppercase tracking-[0.12em] text-[10.5px] font-bold text-accent">
                      {project.location}
                    </span>
                  </div>
                </div>

                {additionalGalleryImages.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                        Interior &amp; Perspective Gallery ({additionalGalleryImages.length} Views)
                      </span>
                      <span className="text-[11px] text-muted-luxury">
                        Click any view to expand
                      </span>
                    </div>
                    <ProjectDetailGallery
                      images={additionalGalleryImages}
                      projectTitle={project.title}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Architectural Overview, Engineering Specs & Project Navigation */}
        <section
          id="specifications"
          className="py-12 sm:py-16 lg:py-20 bg-white"
        >
          <div className="container-shell space-y-12 sm:space-y-16">
            {/* Overview + Specs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Narrative & Engineering */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-accent inline-block" />
                    02 / Engineering &amp; Craft Dossier
                  </span>
                  <h2 className="section-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-text-luxury leading-tight">
                    Architectural Concept &amp; Execution
                  </h2>
                  <p className="text-base text-muted-luxury leading-relaxed pt-1">
                    {project.overview}
                  </p>
                </div>

                {/* Challenge & Solution Pair */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-bg-luxury border border-border-luxury">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent block mb-2">
                      Site Challenge
                    </span>
                    <p className="text-sm text-text-luxury/90 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-text-luxury text-bg-luxury">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent block mb-2">
                      Engineered Solution
                    </span>
                    <p className="text-sm text-bg-luxury/90 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-text-luxury">
                    Key Architectural Features
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.keyFeatures.map((feature, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-bg-luxury border border-border-luxury/80 flex items-start gap-3"
                      >
                        <span className="w-6 h-6 rounded-full bg-accent/15 text-accent text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-sm text-text-luxury leading-snug">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural Highlights */}
                {project.architecturalHighlights && project.architecturalHighlights.length > 0 && (
                  <div className="p-6 rounded-2xl bg-bg-luxury/70 border border-border-luxury space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                      Crafted Details &amp; Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {project.architecturalHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-text-luxury">
                          <span className="text-accent font-bold mt-0.5">◆</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right Technical Specs & Testimonial */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-bg-luxury border border-border-luxury shadow-3d-sm">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-border-luxury">
                    <h3 className="text-lg font-bold font-heading text-text-luxury">
                      Technical Specifications
                    </h3>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent">
                      Specs Sheet
                    </span>
                  </div>

                  <div className="divide-y divide-border-luxury/70">
                    {project.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-luxury">
                          {spec.label}
                        </span>
                        <span className="font-semibold text-text-luxury sm:text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {project.testimonial && (
                  <div className="p-6 sm:p-8 rounded-2xl bg-text-luxury text-bg-luxury relative overflow-hidden">
                    <span className="text-4xl text-accent font-serif leading-none block mb-3">
                      “
                    </span>
                    <blockquote className="text-base sm:text-lg font-medium text-white leading-relaxed italic">
                      {project.testimonial.quote}
                    </blockquote>
                    <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-sm font-bold text-white">
                          {project.testimonial.author}
                        </span>
                        <span className="block text-xs text-accent mt-0.5">
                          {project.testimonial.role}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Navigation: Prev / Next with Ratio-Adaptive Thumbnails */}
            <div className="pt-10 border-t border-border-luxury grid grid-cols-1 md:grid-cols-2 gap-5">
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="group p-4 sm:p-5 rounded-2xl bg-bg-luxury border border-border-luxury hover:border-accent/50 transition-all duration-300 flex items-center gap-4 sm:gap-5"
                >
                  <div className="w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden bg-white border border-border-luxury p-1">
                    <AdaptiveImage
                      src={prev.heroImage}
                      alt={prev.title}
                      sizes="112px"
                      imgClassName="rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent block mb-1">
                      ← Previous Project
                    </span>
                    <h4 className="text-base sm:text-lg font-bold font-heading text-text-luxury group-hover:text-accent transition-colors truncate">
                      {prev.title}
                    </h4>
                    <span className="text-xs text-muted-luxury block mt-0.5">
                      {prev.location}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}`}
                  className="group p-4 sm:p-5 rounded-2xl bg-bg-luxury border border-border-luxury hover:border-accent/50 transition-all duration-300 flex items-center justify-between gap-4 sm:gap-5 text-right"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent block mb-1">
                      Next Project →
                    </span>
                    <h4 className="text-base sm:text-lg font-bold font-heading text-text-luxury group-hover:text-accent transition-colors truncate">
                      {next.title}
                    </h4>
                    <span className="text-xs text-muted-luxury block mt-0.5">
                      {next.location}
                    </span>
                  </div>
                  <div className="w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden bg-white border border-border-luxury p-1">
                    <AdaptiveImage
                      src={next.heroImage}
                      alt={next.title}
                      sizes="112px"
                      imgClassName="rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
