import { TIMELINE_MILESTONES } from "@/data/aboutData";
import ImagePlaceholder from "@/components/about/ImagePlaceholder";

export default function JourneyTimelineSection() {
  return (
    <section className="section-shell bg-text-luxury text-bg-luxury border-b border-white/10">
      <div className="container-shell space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
              <span className="w-7 h-[1px] bg-accent" />
              Growth &amp; Milestones
            </span>
            <h2 className="section-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-white">
              Our Journey in Nagpur
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-bg-luxury/70 max-w-[38ch] leading-relaxed">
            Over a decade of steady, reputation-led growth built one family home at a time.
          </p>
        </div>

        {/* 4-Step Architectural Timeline */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Desktop horizontal connecting rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[26px] left-6 right-6 h-[1px] bg-white/15"
          />

          {TIMELINE_MILESTONES.map((item) => (
            <div
              key={item.year}
              className="relative flex flex-col justify-between p-6 bg-white/[0.04] border border-white/12 hover:border-accent/60 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-heading text-3xl font-extrabold text-accent">
                    {item.year}
                  </span>
                  <span className="px-2.5 py-0.5 bg-white/[0.07] border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                    {item.phase}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-bg-luxury/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Wide Archival Strip Placeholder */}
        <div className="pt-2">
          <ImagePlaceholder
            slotCode="IMG-06"
            label="Milestone Archive / Project Evolution Collage"
            ratio="21:7 Wide Banner"
            variant="dark"
            aspectClass="aspect-[16/9] sm:aspect-[21/7]"
            caption="Horizontal collage or panoramic timeline photo showing Buildnest's evolution from first residential plans (2012) to latest completed bungalows."
          />
        </div>
      </div>
    </section>
  );
}
