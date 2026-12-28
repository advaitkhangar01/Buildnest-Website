import { Quote, Compass, FileCheck2, Sun } from "lucide-react";
import ImagePlaceholder from "@/components/about/ImagePlaceholder";

const PHILOSOPHY_NOTES = [
  {
    icon: Compass,
    title: "Vastu & Orientation First",
    text: "Every floor plan balances family Vastu harmony with practical movement, daylight, and privacy.",
  },
  {
    icon: Sun,
    title: "Engineered for Nagpur Heat",
    text: "Passive cooling, deep projections, and ventilation paths built specifically for Central Indian summers.",
  },
  {
    icon: FileCheck2,
    title: "Contractual Transparency",
    text: "Line-item BOQs, named brands, and written schedules replace vague verbal promises.",
  },
];

export default function FounderStorySection() {
  return (
    <section className="section-shell bg-bg-luxury border-b border-border-luxury">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Founder Portrait Placeholder + Quote */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-3 bg-white border border-border-luxury shadow-3d-sm">
              <ImagePlaceholder
                slotCode="IMG-02"
                label="Founder Portrait — Rohan Shahoo"
                ratio="4:5 Portrait"
                variant="light"
                aspectClass="aspect-[4/5]"
                caption="Natural-light portrait of Architect Rohan Shahoo inside the Nagpur studio or reviewing architectural drawings."
              />
            </div>

            <div className="relative bg-white border border-border-luxury p-5 sm:p-6 shadow-3d-sm">
              <Quote className="w-6 h-6 text-accent/40 mb-2" strokeWidth={1.5} />
              <blockquote className="text-[15px] sm:text-base font-medium text-text-luxury leading-relaxed">
                “True luxury in a family home isn’t loud decoration. It’s a foundation that stays rock-solid for 50 years, rooms that stay naturally cool in May, and a budget that never surprises you.”
              </blockquote>
              <div className="mt-4 pt-3 border-t border-border-luxury flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-text-luxury">Rohan Shahoo</p>
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-accent">
                    Founder &amp; Principal Architect
                  </p>
                </div>
                <span className="text-[11px] font-mono text-muted-luxury">
                  Est. 2012
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6 lg:pt-2">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                <span className="w-7 h-[1px] bg-accent" />
                The Story Behind Buildnest
              </span>
              <h2 className="section-heading text-[clamp(1.85rem,3.4vw,3rem)] font-extrabold text-text-luxury leading-[1.08]">
                Why We Replaced Broken Construction Habits With One Accountable Team.
              </h2>
            </div>

            <div className="space-y-4 text-[15.5px] sm:text-[16.5px] text-muted-luxury leading-[1.78]">
              <p>
                Building your family home should be a proud milestone—yet for most homeowners in Nagpur, the journey turns stressful far too quickly. Architects hand over drawings and disappear, contractors swap materials mid-way, budgets creep upward month after month, and families end up making daily site visits just to prevent mistakes.
              </p>
              <p>
                When Rohan Shahoo started Buildnest in 2012, the goal was simple: design homes that look timeless and feel effortless to live in. By 2016, it became clear that great drawings only succeed when the same team stands behind the concrete, steel, plumbing, and woodwork. That conviction led us to build a full in-house design-and-build firm.
              </p>
              <p>
                Today, over 150 delivered residences later, our civil engineers, architects, interior designers, and master craftspeople work as a single unit—giving Nagpur families fixed-price certainty, live digital site tracking, and a legally backed handover date.
              </p>
            </div>

            {/* Philosophy Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border-luxury">
              {PHILOSOPHY_NOTES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 bg-white border border-border-luxury space-y-2"
                  >
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                    <h3 className="text-sm font-bold text-text-luxury leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[12.5px] text-muted-luxury leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
