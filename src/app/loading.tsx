export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-luxury text-text-luxury">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="font-heading-excn text-lg font-bold tracking-[0.3em] uppercase">
          BUILD<span className="text-accent font-light">NEST</span>
        </span>
        <span className="text-xs font-mono tracking-widest text-muted-luxury uppercase">
          Loading...
        </span>
      </div>
    </div>
  );
}
