import Link from "next/link";
import AdaptiveImage from "@/components/AdaptiveImage";

const projects = [
  {
    title: "Ashirwad Nagar Modern G+2 Residence",
    slug: "ashirwad-nagar",
    category: "Contemporary Residence",
    image: "/images/projects/ashirwad-nagar/elevation.webp",
    location: "Ashirwad Nagar, Nagpur",
  },
  {
    title: "Govt. Press Society Corner Mixed-Use",
    slug: "govt-press-society-dhaba",
    category: "Mixed-Use Building",
    image: "/images/projects/govt-press-society-dhaba/elevation.webp",
    location: "Dhaba, Nagpur",
  },
  {
    title: "Jaitala Stilt + 3 Urban Residence",
    slug: "jaitala",
    category: "Urban Residence",
    image: "/images/projects/jaitala/elevation.webp",
    location: "Jaitala, Nagpur",
  },
  {
    title: "New Amar Nagar Sculptural Villa",
    slug: "new-amar-nagar",
    category: "Luxury Villa",
    image: "/images/projects/new-amar-nagar/elevation.webp",
    location: "New Amar Nagar, Nagpur",
  },
  {
    title: "Koradi Corner Commercial & Residences",
    slug: "koradi",
    category: "Mixed-Use Building",
    image: "/images/projects/koradi/elevation.webp",
    location: "Koradi, Nagpur",
  },
  {
    title: "Manewada Square Curved Facade Home",
    slug: "manewada-square",
    category: "Contemporary Villa",
    image: "/images/projects/manewada-square/elevation.webp",
    location: "Manewada Square, Nagpur",
  },
  {
    title: "Uday Nagar Jaali Tower Residence",
    slug: "uday-nagar",
    category: "Modern Residence",
    image: "/images/projects/uday-nagar/elevation.webp",
    location: "Uday Nagar, Nagpur",
  },
];

type ProjectCardItem = (typeof projects)[number];

function ProjectShowcaseCard({
  project,
  sizes,
  compact = false,
}: {
  project: ProjectCardItem;
  sizes: string;
  compact?: boolean;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="block cursor-pointer h-full">
      <div className="relative w-full overflow-hidden rounded-2xl bg-border-luxury group shadow-3d-md border border-border-luxury">
        <AdaptiveImage
          src={project.image}
          alt={project.title}
          sizes={sizes}
          imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
        </AdaptiveImage>

        <div
          className={`absolute bottom-0 left-0 right-0 flex flex-col justify-end text-bg-luxury z-10 ${
            compact ? "p-4 sm:p-6" : "p-5 sm:p-8"
          }`}
        >
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.15em] text-accent uppercase mb-1">
            {project.category}
          </span>

          <h3
            className={`font-bold tracking-tight text-white font-heading mb-1.5 ${
              compact ? "text-[18px] sm:text-[22px]" : "text-[20px] sm:text-[26px]"
            }`}
          >
            {project.title}
          </h3>

          <div className="flex items-center justify-between text-bg-luxury/90">
            <span className="text-xs sm:text-sm font-medium tracking-wide">
              {project.location}
            </span>

            <span className="text-[11px] font-bold tracking-[0.15em] text-white uppercase flex items-center gap-1.5">
              Explore
              <svg className="w-3.5 h-3.5 stroke-white" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 lg:py-28 bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-12">
          <div className="flex flex-col gap-4 max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              03 / Our Work
            </span>
            <h2 className="section-heading text-[clamp(32px,4.5vw,52px)] text-text-luxury leading-[1.1] font-bold">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <ProjectShowcaseCard
              project={projects[0]}
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 lg:gap-8">
            <ProjectShowcaseCard
              project={projects[1]}
              sizes="(max-width: 1024px) 100vw, 58vw"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-start">
              <ProjectShowcaseCard
                project={projects[2]}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                compact
              />
              <ProjectShowcaseCard
                project={projects[3]}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                compact
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8 items-start">
          <ProjectShowcaseCard
            project={projects[4]}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            compact
          />
          <ProjectShowcaseCard
            project={projects[5]}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            compact
          />
          <ProjectShowcaseCard
            project={projects[6]}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            compact
          />
        </div>
      </div>
    </section>
  );
}
