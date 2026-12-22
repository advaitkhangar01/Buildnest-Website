import Image from "next/image";
import { WHY_BUILDNEST_DATA } from "@/data/whyBuildnestData";

export default function WhyBuildnest() {
  return (
    <section
      id="why-us"
      className="relative section-shell bg-bg-luxury border-b border-border-luxury/60"
    >
      {/* Monochrome comic-style section background with tint and fade overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/images/values-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center grayscale contrast-125 opacity-[0.16]"
        />
        {/* Warm architectural tint overlay */}
        <div className="absolute inset-0 bg-accent/[0.08] mix-blend-multiply" />
        {/* Directional & edge fade overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-luxury/95 via-bg-luxury/75 to-bg-luxury/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-luxury/80 via-transparent to-bg-luxury/90" />
      </div>

      <div className="container-shell relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-3.5">
            <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              05 / Values
            </span>
            <h2 className="section-heading text-[clamp(28px,3.6vw,46px)] text-text-luxury leading-[1.1] font-bold">
              Built on Trust. Delivered Without Drama.
            </h2>
            <p className="text-muted-luxury text-[15px] leading-[1.68] font-normal max-w-[36ch]">
              Fixed budgets, astrology-verified planning, and strict quality control—protecting your family investment at every milestone.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {WHY_BUILDNEST_DATA.map((param, idx) => (
              <div
                key={param.title}
                className="p-5 sm:p-6 bg-white rounded-2xl border border-border-luxury shadow-3d-sm flex flex-col gap-2.5 text-left h-full"
              >
                <span className="text-[10px] font-mono tracking-wider text-accent font-bold uppercase">
                  0{idx + 1} {"//"} VAL
                </span>
                <h3 className="text-[19px] sm:text-[20px] font-bold text-text-luxury font-heading tracking-tight">
                  {param.title}
                </h3>
                <p className="text-muted-luxury text-[14px] leading-[1.65] font-normal">
                  {param.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
