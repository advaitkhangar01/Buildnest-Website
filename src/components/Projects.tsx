import Link from "next/link";
import AdaptiveImage from "@/components/AdaptiveImage";
import { PROJECTS_DATA, type ProjectData } from "@/data/projectsData";

const ROW_ONE_PROJECTS = [
  {
    slug: "ashirwad-nagar",
    colClass: "sm:col-span-1 lg:col-span-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  },
  {
    slug: "govt-press-society-dhaba",
    colClass: "sm:col-span-1 lg:col-span-4",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  },
  {
    slug: "manewada-square",
    colClass: "sm:col-span-2 lg:col-span-5",
    sizes: "(max-width: 1024px) 100vw, 42vw",
  },
] as const;

const ROW_TWO_SLUGS = ["jaitala", "new-amar-nagar", "koradi", "uday-nagar"] as const;

function getProject(slug: string): ProjectData {
  const project = PROJECTS_DATA[slug];
  if (!project) {
    throw new Error(`Missing project data for slug: ${slug}`);
  }
  return project;
}

function ProjectGalleryCard({
  project,
  sizes,
  className = "",
}: {
  project: ProjectData;
  sizes: string;
  className?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-border-luxury shadow-3d-sm hover:shadow-3d-md hover:border-accent/40 transition-all duration-300 ${className}`}
    >
      <div className="w-full bg-bg-luxury overflow-hidden border-b border-border-luxury/60">
        <AdaptiveImage
          src={project.heroImage}
          alt={project.title}
          sizes={sizes}
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold tracking-[0.14em] uppercase">
            <span className="text-accent">{project.category}</span>
            <span className="text-muted-luxury">{project.area}</span>
          </div>

          <h3 className="text-[17px] sm:text-[18px] font-bold tracking-tight text-text-luxury font-heading leading-snug group-hover:text-accent transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="pt-2.5 border-t border-border-luxury/70 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-luxury truncate">
            {project.location}
          </span>

          <span className="text-[11px] font-bold tracking-[0.14em] text-text-luxury group-hover:text-accent uppercase flex items-center gap-1.5 shrink-0 transition-colors">
            Explore
            <svg
              className="w-3.5 h-3.5 stroke-current transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative section-shell bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="container-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div className="flex flex-col gap-3 max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              03 / Our Work
            </span>
            <h2 className="section-heading text-[clamp(28px,3.6vw,48px)] text-text-luxury leading-[1.1] font-bold">
              Built Across Nagpur. Real Homes, Real Craft.
            </h2>
          </div>
          <div>
            <Link
              href="/projects"
              className="text-xs font-bold tracking-[0.15em] text-text-luxury hover:text-accent uppercase flex items-center gap-3 group transition-colors"
            >
              Explore All Completed Homes
              <svg
                className="w-4 h-4 stroke-current transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {ROW_ONE_PROJECTS.map(({ slug, colClass, sizes }) => (
              <ProjectGalleryCard
                key={slug}
                project={getProject(slug)}
                sizes={sizes}
                className={colClass}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {ROW_TWO_SLUGS.map((slug) => (
              <ProjectGalleryCard
                key={slug}
                project={getProject(slug)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
