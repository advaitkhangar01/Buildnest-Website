export default function ArchitecturalDrawingBg() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden bg-[#F4F2ED]"
      aria-hidden="true"
    >
      {/* Continuous Fine Architectural Graph Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(185, 183, 176, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(185, 183, 176, 0.22) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Continuous Major Grid Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(185, 183, 176, 0.32) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(185, 183, 176, 0.32) 1px, transparent 1px)
          `,
          backgroundSize: "192px 192px",
        }}
      />
    </div>
  );
}
