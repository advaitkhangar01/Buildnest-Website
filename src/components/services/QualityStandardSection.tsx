import Link from "next/link";

const QUALITY_PILLARS = [
  {
    num: "01.",
    title: "Transparent Fixed-Price BOQ",
    body: "No hidden costs or mid-build budget inflations. A detailed itemized Bill of Quantities is locked before construction begins.",
  },
  {
    num: "02.",
    title: "Certified Lab & Water Testing",
    body: "Every batch of UltraTech/Ambuja cement and ISI Mark steel is verified, alongside 14-day slab and 2-3 day bathroom water retention checks.",
  },
  {
    num: "03.",
    title: "Single-Point Responsibility",
    body: "Zero contractor coordination stress. One dedicated Buildnest team manages architecture, sanctions, civil execution, and interiors.",
  },
];

export default function QualityStandardSection() {
  return (
    <section className="py-14 sm:py-16 bg-text-luxury text-bg-luxury">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-accent uppercase block mb-2">
            Our Guarantee
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight font-heading text-white">
            The Buildnest Quality Standard
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {QUALITY_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="p-7 sm:p-8 rounded-2xl border border-white/15 bg-white/[0.06]"
            >
              <span className="text-3xl font-bold text-accent font-mono block mb-3">
                {pillar.num}
              </span>
              <h3 className="text-xl font-bold mb-3 text-white">{pillar.title}</h3>
              <p className="text-sm text-bg-luxury/85 leading-relaxed font-medium">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Consultation Strip */}
        <div className="mt-12 p-7 sm:p-10 rounded-2xl border border-white/15 bg-gradient-to-r from-primary/30 via-white/[0.06] to-accent/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold">
              Ready to Start Your Nagpur Home?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Get a Custom Floor Plan &amp; Fixed-Price Estimate
            </h3>
            <p className="text-sm sm:text-base text-bg-luxury/80">
              Visit our Nagpur studio or schedule a site visit with our lead architects and civil engineers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-7 py-4 rounded-lg bg-accent text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-text-luxury transition-colors"
            >
              Schedule Site Consultation
            </Link>
            <Link
              href="/projects"
              className="px-7 py-4 rounded-lg border border-white/25 text-white font-bold text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
