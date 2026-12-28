import { Check, Minus } from "lucide-react";
import { ABOUT_PILLARS, MODEL_COMPARISON } from "@/data/aboutData";

export default function GuaranteesComparisonSection() {
  return (
    <>
      {/* Four Guarantees Band */}
      <section className="section-shell bg-bg-luxury border-b border-border-luxury">
        <div className="container-shell space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                <span className="w-7 h-[1px] bg-accent" />
                Our Core Pillars
              </span>
              <h2 className="section-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-text-luxury">
                The Four Guarantees of Buildnest
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-muted-luxury max-w-[38ch] leading-relaxed">
              Written commitments built into every residential contract we sign in Nagpur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="group p-6 bg-white border border-border-luxury hover:border-accent/60 transition-colors duration-200 shadow-3d-sm flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-border-luxury pb-3">
                    <span className="font-mono text-2xl font-extrabold text-accent">
                      {pillar.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary font-bold">
                      Guaranteed
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-text-luxury leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-luxury leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-luxury/70 text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-primary">
                  {pillar.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Band */}
      <section className="section-shell bg-white border-b border-border-luxury">
        <div className="container-shell space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
              <span className="w-7 h-[1px] bg-accent" />
              Why Homeowners Switch
            </span>
            <h2 className="section-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-text-luxury">
              Typical Contractors vs. The Buildnest Standard
            </h2>
          </div>

          <div className="border border-border-luxury overflow-hidden">
            {/* Table Header */}
            <div className="hidden md:grid md:grid-cols-12 bg-text-luxury text-white text-[11px] font-mono uppercase tracking-[0.16em] font-bold">
              <div className="md:col-span-3 px-6 py-4 border-r border-white/10">
                What Matters Most
              </div>
              <div className="md:col-span-4 px-6 py-4 border-r border-white/10 text-white/65">
                Typical Local Contractor
              </div>
              <div className="md:col-span-5 px-6 py-4 text-accent">
                Buildnest Single-Contract Model
              </div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-border-luxury">
              {MODEL_COMPARISON.map((row) => (
                <div
                  key={row.criterion}
                  className="grid grid-cols-1 md:grid-cols-12 text-sm"
                >
                  <div className="md:col-span-3 px-5 sm:px-6 py-4 md:py-5 font-bold text-text-luxury bg-bg-luxury/70 md:border-r border-border-luxury">
                    {row.criterion}
                  </div>
                  <div className="md:col-span-4 px-5 sm:px-6 py-3 md:py-5 text-muted-luxury flex items-start gap-2.5 md:border-r border-border-luxury">
                    <Minus className="w-4 h-4 text-muted-luxury/60 shrink-0 mt-0.5" />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="md:col-span-5 px-5 sm:px-6 py-3.5 md:py-5 text-text-luxury font-medium bg-primary/[0.03] flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{row.buildnest}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
