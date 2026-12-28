import { STUDIO_MOMENTS } from "@/data/aboutData";
import ImagePlaceholder from "@/components/about/ImagePlaceholder";

export default function StudioCultureSection() {
  return (
    <section className="section-shell bg-white border-b border-border-luxury">
      <div className="container-shell space-y-8 sm:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
              <span className="w-7 h-[1px] bg-accent" />
              Inside the Practice
            </span>
            <h2 className="section-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-text-luxury">
              From Drafting Table to Finished Key.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-muted-luxury max-w-[40ch] leading-relaxed">
            Every residence moves seamlessly across our three integrated studio disciplines—no handoff gaps, no diluted intent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIO_MOMENTS.map((moment) => (
            <article key={moment.slotCode} className="group flex flex-col gap-4">
              <ImagePlaceholder
                slotCode={moment.slotCode}
                label={moment.title}
                ratio="16:10 Landscape"
                variant="light"
                aspectClass="aspect-[16/10]"
                caption={moment.caption}
              />
              <div className="space-y-1.5 border-t border-border-luxury pt-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-text-luxury">
                    {moment.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-primary font-bold">
                    {moment.tag}
                  </span>
                </div>
                <p className="text-sm text-muted-luxury leading-relaxed">
                  {moment.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
