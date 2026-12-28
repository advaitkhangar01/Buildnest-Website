import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_METRICS } from "@/data/aboutData";
import ImagePlaceholder from "@/components/about/ImagePlaceholder";

export default function AboutHero() {
  return (
    <section className="relative bg-text-luxury text-bg-luxury border-b border-white/10 overflow-hidden">
      {/* Subtle architectural ambient gradients */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-36 right-0 w-[520px] h-[520px] bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] bg-accent/15 rounded-full blur-3xl" />
      </div>

      <div className="container-shell pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-[11px] font-mono uppercase tracking-[0.2em] text-accent">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>About Buildnest {"//"} Est. 2012 · Nagpur</span>
            </div>

            <h1 className="section-heading text-[clamp(2.25rem,4.6vw,4.15rem)] font-extrabold tracking-tight leading-[1.02] text-white">
              Strong Foundations.
              <br />
              Honest Craft.{" "}
              <span className="text-accent">Built for Generations.</span>
            </h1>

            <p className="text-base sm:text-lg text-bg-luxury/85 font-normal max-w-[56ch] leading-relaxed">
              Founded by Architect Rohan Shahoo, Buildnest brings architectural design, civil engineering, municipal sanctions, and bespoke interiors under one accountable roof for families across Nagpur and Central India.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-white font-bold text-xs uppercase tracking-[0.16em] hover:bg-white hover:text-text-luxury transition-colors duration-200"
              >
                Book Free Consultation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/25 text-white font-bold text-xs uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors duration-200"
              >
                Explore Completed Homes
              </Link>
            </div>
          </div>

          {/* Right Placeholder Frame */}
          <div className="lg:col-span-5">
            <div className="p-3 sm:p-4 bg-white/[0.04] border border-white/15 shadow-3d-dark space-y-3">
              <ImagePlaceholder
                slotCode="IMG-01"
                label="Signature Residence / Studio Hero"
                ratio="4:3 Landscape"
                badge="EST. 2012"
                variant="dark"
                aspectClass="aspect-[4/3]"
                caption="Hero photograph of a flagship completed Buildnest bungalow or studio team on site in Nagpur."
              />
              <div className="flex items-center justify-between gap-4 px-2 py-1 text-[11px] font-mono text-white/70">
                <span>21.1009° N, 79.0684° E</span>
                <span className="text-accent uppercase tracking-wider font-semibold">
                  Somalwada, Nagpur
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Proof Bar */}
        <div className="mt-10 lg:mt-12 pt-7 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ABOUT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <span className="block font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {metric.value}
              </span>
              <span className="block text-xs font-mono uppercase tracking-[0.14em] text-accent font-bold">
                {metric.label}
              </span>
              <p className="text-xs sm:text-[13px] text-bg-luxury/65 leading-snug max-w-[26ch]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
