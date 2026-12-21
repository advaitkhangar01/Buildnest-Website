import { WHY_BUILDNEST_DATA } from "@/data/whyBuildnestData";

export default function WhyBuildnest() {
  return (
    <section
      id="why-us"
      className="relative py-12 sm:py-16 lg:py-24 bg-bg-luxury border-b border-border-luxury/60"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 flex flex-col gap-5">
            <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              05 / Values
            </span>
            <h2 className="section-heading text-[clamp(32px,4.5vw,52px)] text-text-luxury leading-[1.1] font-bold">
              Built on Trust. Delivered Without Drama.
            </h2>
            <p className="text-muted-luxury text-[15px] leading-[1.75] font-normal max-w-[34ch]">
              Fixed budgets, astrology-verified planning, and strict quality control—protecting your family investment at every milestone.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {WHY_BUILDNEST_DATA.map((param, idx) => (
              <div
                key={param.title}
                className="p-6 bg-white rounded-2xl border border-border-luxury shadow-3d-sm flex flex-col gap-3 text-left h-full"
              >
                <span className="text-[10px] font-mono tracking-wider text-accent font-bold uppercase">
                  0{idx + 1} {"//"} VAL
                </span>
                <h3 className="text-[20px] font-bold text-text-luxury font-heading tracking-tight">
                  {param.title}
                </h3>
                <p className="text-muted-luxury text-[14px] leading-[1.7] font-normal">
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
