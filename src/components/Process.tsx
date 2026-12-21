import { PROCESS_STEPS, ProcessStep } from "@/data/processData";

function ProcessStepIcon({ type }: { type: ProcessStep["iconType"] }) {
  switch (type) {
    case "concept":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="3" width="20" height="14" rx="2" strokeDasharray="4 2" />
          <path d="M6 17v4m12-4v4M3 21h18" strokeLinecap="round" />
          <path d="M7 7h10M7 11h6" strokeLinecap="round" />
        </svg>
      );
    case "cad":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeOpacity="0.25" />
          <path d="M6 6h12v4H6z" fill="currentColor" fillOpacity="0.06" />
          <circle cx="12" cy="12" r="4" strokeDasharray="2 2" />
        </svg>
      );
    case "permits":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="15" r="2.5" fill="currentColor" fillOpacity="0.1" />
        </svg>
      );
    case "civil":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 21V9l8-4 8 4v12" strokeLinecap="round" />
          <path d="M4 13h16M4 17h16" />
          <path d="M12 5v16" strokeOpacity="0.3" />
          <rect x="7" y="13" width="2" height="4" />
          <rect x="15" y="13" width="2" height="4" />
        </svg>
      );
    case "fitouts":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 12h18M12 3v18" strokeOpacity="0.25" />
          <path d="M8 18h8M12 18v-4M10 14h4l-1-4h-2l-1 4z" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.06" />
          <path d="M12 6a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      );
    case "handover":
      return (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="8" cy="12" r="4" />
          <path d="M12 12h9v3m-3-3v3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="17" cy="7" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export default function Process() {
  return (
    <section
      id="process"
      className="relative bg-white border-b border-border-luxury/60 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-[640px]">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3 mb-3">
              <span className="w-6 h-[1px] bg-accent inline-block" />
              04 / How We Work
            </span>
            <h2 className="section-heading text-[clamp(32px,4.5vw,48px)] text-text-luxury leading-[1.1] font-bold">
              From Plot to Key Handover.
            </h2>
          </div>

          <p className="text-muted-luxury text-sm sm:text-base font-light max-w-[42ch] leading-relaxed">
            Six structured engineering and execution phases with fixed milestones and transparent deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="p-6 sm:p-8 rounded-2xl border border-border-luxury bg-bg-luxury/40 hover:bg-white hover:shadow-3d-md transition-all duration-200 flex flex-col gap-5 text-left relative"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full border border-border-luxury bg-white flex items-center justify-center text-xs font-mono font-bold text-text-luxury">
                    {step.num}
                  </span>
                  <div className="text-accent">
                    <ProcessStepIcon type={step.iconType} />
                  </div>
                </div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase">
                  {step.phase}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-[20px] sm:text-[22px] font-bold tracking-tight text-text-luxury font-heading leading-tight">
                  {step.title}
                </h3>
                <p className="text-muted-luxury text-sm leading-[1.65] font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="h-[1px] bg-border-luxury mt-auto" />
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">
                  Key Deliverables
                </span>
                <ul className="flex flex-col gap-1.5">
                  {step.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-text-luxury font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
