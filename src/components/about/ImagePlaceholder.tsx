import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  slotCode: string;
  label: string;
  ratio: string;
  caption?: string;
  aspectClass?: string;
  variant?: "light" | "dark";
  badge?: string;
  className?: string;
}

export default function ImagePlaceholder({
  slotCode,
  label,
  ratio,
  caption,
  aspectClass = "aspect-[16/10]",
  variant = "light",
  badge,
  className = "",
}: ImagePlaceholderProps) {
  const isDark = variant === "dark";

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label} (${ratio})`}
      className={`relative w-full overflow-hidden border select-none ${aspectClass} ${
        isDark
          ? "bg-[#15181C] border-white/15 text-white"
          : "bg-[#F3F0EA] border-border-luxury text-text-luxury"
      } ${className}`}
    >
      {/* Subtle Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(15,92,105,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,92,105,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Subtle Diagonal Framing Lines */}
      <svg
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full pointer-events-none ${
          isDark ? "text-white/[0.06]" : "text-primary/[0.08]"
        }`}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Corner Registration Marks */}
      <span
        aria-hidden="true"
        className={`absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 ${
          isDark ? "border-accent/80" : "border-accent"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 ${
          isDark ? "border-accent/80" : "border-accent"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 ${
          isDark ? "border-accent/80" : "border-accent"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 ${
          isDark ? "border-accent/80" : "border-accent"
        }`}
      />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4">
        <span
          className={`inline-flex items-center gap-2 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase border ${
            isDark
              ? "bg-black/40 border-white/15 text-accent"
              : "bg-white/80 border-border-luxury text-primary"
          }`}
        >
          {slotCode}
        </span>

        {badge ? (
          <span className="px-2.5 py-0.5 bg-accent text-white font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
            {badge}
          </span>
        ) : (
          <span
            className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
              isDark ? "text-white/55" : "text-muted-luxury"
            }`}
          >
            {ratio}
          </span>
        )}
      </div>

      {/* Centered Placeholder Emblem & Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 border border-dashed ${
            isDark
              ? "border-accent/60 bg-white/[0.04] text-accent"
              : "border-primary/40 bg-white/80 text-primary"
          }`}
        >
          <ImageIcon className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <p
          className={`text-xs sm:text-sm font-bold uppercase tracking-[0.14em] ${
            isDark ? "text-white/90" : "text-text-luxury"
          }`}
        >
          {label}
        </p>
        <p
          className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
            isDark ? "text-white/50" : "text-muted-luxury"
          }`}
        >
          Image Placeholder · {ratio}
        </p>
        {caption && (
          <p
            className={`mt-2.5 max-w-[34ch] text-[11.5px] leading-relaxed ${
              isDark ? "text-white/60" : "text-muted-luxury"
            }`}
          >
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
