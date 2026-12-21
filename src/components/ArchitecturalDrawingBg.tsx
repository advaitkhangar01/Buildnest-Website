export default function ArchitecturalDrawingBg() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden bg-[#F4F2ED]"
      aria-hidden="true"
    >
      {/* Subtle Architectural Graph Grid (#E6E3DC) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #E6E3DC 1px, transparent 1px),
            linear-gradient(to bottom, #E6E3DC 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Fine Major Grid Overlay */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, #DDD9D0 1px, transparent 1px),
            linear-gradient(to bottom, #DDD9D0 1px, transparent 1px)
          `,
          backgroundSize: "192px 192px",
        }}
      />

      {/* Full-Bleed Architectural CAD Sheet Linework */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Drawing Sheet Border */}
        <rect
          x="28"
          y="108"
          width="1384"
          height="764"
          stroke="#B9B7B0"
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />

        {/* Corner Registration Marks */}
        <g stroke="#B9B7B0" strokeWidth="0.9" strokeOpacity="0.8">
          <path d="M20 108 H36 M28 100 V116" />
          <path d="M1404 108 H1420 M1412 100 V116" />
          <path d="M20 872 H36 M28 864 V880" />
          <path d="M1404 872 H1420 M1412 864 V880" />
        </g>

        {/* Horizontal Architectural Datum & Elevation Lines */}
        <g stroke="#B9B7B0" strokeWidth="0.6" strokeDasharray="6 6" strokeOpacity="0.6">
          <line x1="28" y1="220" x2="1412" y2="220" />
          <line x1="28" y1="480" x2="1412" y2="480" />
          <line x1="28" y1="740" x2="1412" y2="740" />
        </g>

        {/* Vertical Structural Axis Lines */}
        <g stroke="#B9B7B0" strokeWidth="0.6" strokeDasharray="4 6" strokeOpacity="0.55">
          <line x1="240" y1="108" x2="240" y2="872" />
          <line x1="680" y1="108" x2="680" y2="872" />
          <line x1="1060" y1="108" x2="1060" y2="872" />
          <line x1="1320" y1="108" x2="1320" y2="872" />
        </g>

        {/* Grid Axis Bubbles along Top Sheet Margin */}
        <g fontFamily="monospace" fontSize="9" fill="#B9B7B0" textAnchor="middle">
          <circle cx="240" cy="126" r="10" stroke="#B9B7B0" strokeWidth="0.75" fill="#F4F2ED" />
          <text x="240" y="129">A</text>

          <circle cx="680" cy="126" r="10" stroke="#B9B7B0" strokeWidth="0.75" fill="#F4F2ED" />
          <text x="680" y="129">B</text>

          <circle cx="1060" cy="126" r="10" stroke="#B9B7B0" strokeWidth="0.75" fill="#F4F2ED" />
          <text x="1060" y="129">C</text>

          <circle cx="1320" cy="126" r="10" stroke="#B9B7B0" strokeWidth="0.75" fill="#F4F2ED" />
          <text x="1320" y="129">D</text>
        </g>

        {/* Subtle Background Architectural Plan & Elevation Underlay (Right & Lower) */}
        <g stroke="#B9B7B0" strokeWidth="0.7" strokeOpacity="0.45">
          {/* Partial Courtyard Floor Plan Trace */}
          <rect x="840" y="180" width="440" height="260" />
          <rect x="860" y="200" width="180" height="120" />
          <rect x="1060" y="200" width="200" height="220" />
          <line x1="840" y1="340" x2="1060" y2="340" />

          {/* Door Swing Arcs */}
          <path d="M980 320 A36 36 0 0 1 1016 284" strokeDasharray="3 3" />
          <line x1="980" y1="320" x2="980" y2="284" />

          <path d="M1060 250 A40 40 0 0 0 1100 210" strokeDasharray="3 3" />
          <line x1="1060" y1="210" x2="1100" y2="210" />

          {/* Staircase Treads */}
          <g strokeOpacity="0.4">
            <line x1="1200" y1="220" x2="1250" y2="220" />
            <line x1="1200" y1="232" x2="1250" y2="232" />
            <line x1="1200" y1="244" x2="1250" y2="244" />
            <line x1="1200" y1="256" x2="1250" y2="256" />
            <line x1="1200" y1="268" x2="1250" y2="268" />
            <line x1="1200" y1="280" x2="1250" y2="280" />
          </g>

          {/* Subtle Dimension Ticks */}
          <line x1="840" y1="164" x2="1280" y2="164" />
          <line x1="840" y1="158" x2="840" y2="170" />
          <line x1="1060" y1="158" x2="1060" y2="170" />
          <line x1="1280" y1="158" x2="1280" y2="170" />
        </g>

        {/* Subtle Left-Side Technical Margin Marks (Low opacity so headline stays primary) */}
        <g stroke="#B9B7B0" strokeWidth="0.6" strokeOpacity="0.35">
          <circle cx="48" cy="220" r="8" />
          <text x="48" y="223" fontFamily="monospace" fontSize="8" fill="#B9B7B0" textAnchor="middle">
            01
          </text>
          <circle cx="48" cy="480" r="8" />
          <text x="48" y="483" fontFamily="monospace" fontSize="8" fill="#B9B7B0" textAnchor="middle">
            02
          </text>
          <circle cx="48" cy="740" r="8" />
          <text x="48" y="743" fontFamily="monospace" fontSize="8" fill="#B9B7B0" textAnchor="middle">
            03
          </text>
        </g>

        {/* North Compass & Scale Metadata (Bottom Right Sheet Corner) */}
        <g transform="translate(1275, 815)" opacity="0.65">
          <circle cx="0" cy="0" r="14" stroke="#B9B7B0" strokeWidth="0.75" />
          <path d="M0 -18 L4 0 L0 -4 L-4 0 Z" fill="#B77A43" />
          <text
            x="24"
            y="-2"
            fontFamily="monospace"
            fontSize="8"
            fill="#444444"
            letterSpacing="0.14em"
          >
            N // 21.1458° N
          </text>
          <text
            x="24"
            y="10"
            fontFamily="monospace"
            fontSize="8"
            fill="#B9B7B0"
            letterSpacing="0.14em"
          >
            SCALE 1:100
          </text>
        </g>
      </svg>

      {/* Soft Left-to-Right Paper Readability Veil */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 24% 48%, rgba(244, 242, 237, 0.72) 0%, rgba(244, 242, 237, 0.15) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
