import type { ReactNode } from "react";

export type BackdropDomain = "all" | "stem" | "robotics" | "iot" | "ai" | "csl" | "atl";
export type BackdropSurface = "white" | "ivory" | "ivory-deep";

type DomainBackdropProps = {
  domain?: BackdropDomain;
  surface?: BackdropSurface;
  className?: string;
  children: ReactNode;
};

// Detailed vintage-blueprint drafting tile (360×360 seamless repeat).
// Uses AUD Machine palette (#011958 navy, #315b91 steel, #b0d503 lime)
// tuned to a refined mid-subtle opacity (~0.085–0.12 linework, 0.22–0.28 muted lime touches)
// so the ivory background looks rich, technical, and alive without competing with text.
function DomainTile({ domain }: { domain: BackdropDomain }) {
  const id = `aud-blueprint-${domain}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} width="360" height="360" patternUnits="userSpaceOnUse">
          {/* Fine architectural drafting dot grid + registration crosshairs */}
          <g fill="#011958" fillOpacity="0.075">
            <circle cx="0" cy="0" r="1.1" />
            <circle cx="90" cy="0" r="0.9" />
            <circle cx="180" cy="0" r="1.1" />
            <circle cx="270" cy="0" r="0.9" />
            <circle cx="0" cy="90" r="0.9" />
            <circle cx="180" cy="90" r="0.9" />
            <circle cx="0" cy="180" r="1.1" />
            <circle cx="90" cy="180" r="0.9" />
            <circle cx="270" cy="180" r="0.9" />
            <circle cx="90" cy="270" r="0.9" />
            <circle cx="270" cy="270" r="0.9" />
          </g>
          {/* Vintage crosshair ticks */}
          <g stroke="#315b91" strokeWidth="1" strokeOpacity="0.14" strokeLinecap="round">
            <path d="M174 180 H186 M180 174 V186" />
            <path d="M350 90 H358 M354 86 V94" />
            <path d="M84 316 H92 M88 312 V320" />
          </g>
          {/* Soft circuit trace paths linking the schematics */}
          <g fill="none" stroke="#315b91" strokeWidth="1.05" strokeOpacity="0.11" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 128 H102 L116 142 H148" strokeDasharray="3 4" />
            <circle cx="148" cy="142" r="2.8" fill="#b0d503" fillOpacity="0.34" stroke="#011958" strokeOpacity="0.16" />
            <path d="M238 228 H274 L290 212" />
            <circle cx="290" cy="212" r="2.4" fill="#f6f4ec" strokeOpacity="0.2" />
            <path d="M126 286 H168 L180 274 H212" strokeDasharray="2 5" />
          </g>

          {/* ---- Detailed Microcontroller IC Chip ---- */}
          {(domain === "all" || domain === "robotics" || domain === "iot" || domain === "csl") && (
            <g transform="translate(28 28)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Outer pins */}
              <path
                d="M16 2 V12 M26 2 V12 M36 2 V12 M46 2 V12 M16 54 V64 M26 54 V64 M36 54 V64 M46 54 V64 M2 20 H12 M2 30 H12 M2 40 H12 M50 20 H60 M50 30 H60 M50 40 H60"
                stroke="#011958"
                strokeWidth="1.3"
                strokeOpacity="0.11"
              />
              {/* IC body & chamfer notch */}
              <rect x="12" y="12" width="38" height="42" rx="4" fill="#fcfbf6" fillOpacity="0.35" stroke="#011958" strokeWidth="1.4" strokeOpacity="0.12" />
              <path d="M26 12 A5 5 0 0 0 36 12" stroke="#315b91" strokeWidth="1.2" strokeOpacity="0.15" />
              {/* Inner silicon die + diagonal hatching */}
              <rect x="21" y="22" width="20" height="22" rx="2" fill="#b0d503" fillOpacity="0.14" stroke="#315b91" strokeWidth="1.1" strokeOpacity="0.18" />
              <line x1="25" y1="27" x2="37" y2="27" stroke="#011958" strokeWidth="0.9" strokeOpacity="0.12" />
              <line x1="25" y1="32" x2="37" y2="32" stroke="#011958" strokeWidth="0.9" strokeOpacity="0.12" />
              <line x1="25" y1="37" x2="33" y2="37" stroke="#011958" strokeWidth="0.9" strokeOpacity="0.12" />
              <circle cx="17" cy="18" r="1.6" fill="#011958" fillOpacity="0.16" />
            </g>
          )}

          {/* ---- Detailed Drafting Triangle Set Square & Graduated Ruler ---- */}
          {(domain === "all" || domain === "stem") && (
            <g transform="translate(26 218)" fill="none" stroke="#011958" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 78 L78 78 L0 0 Z" fill="#fcfbf6" fillOpacity="0.3" strokeWidth="1.35" strokeOpacity="0.12" />
              <path d="M12 66 L48 66 L12 30 Z" stroke="#315b91" strokeWidth="1.1" strokeOpacity="0.14" />
              {/* Millimeter graduation marks */}
              <path
                d="M12 78 V73 M20 78 V75 M28 78 V73 M36 78 V75 M44 78 V73 M52 78 V75 M60 78 V73 M68 78 V75"
                strokeWidth="1"
                strokeOpacity="0.15"
              />
              {/* Angle arc */}
              <path d="M58 78 A20 20 0 0 0 64 64" stroke="#b0d503" strokeWidth="1.6" strokeOpacity="0.34" />
            </g>
          )}

          {/* ---- Detailed Meshing Precision Gear Pair ---- */}
          {(domain === "all" || domain === "robotics" || domain === "csl" || domain === "atl") && (
            <g transform="translate(242 222)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Dashed pitch circle */}
              <circle cx="32" cy="36" r="24" stroke="#315b91" strokeWidth="0.9" strokeOpacity="0.14" strokeDasharray="3 3" />
              {/* Main gear outer body */}
              <circle cx="32" cy="36" r="20" stroke="#011958" strokeWidth="1.35" strokeOpacity="0.12" />
              <path
                d="M32 10 V16 M32 56 V62 M6 36 H12 M52 36 H58 M13.6 17.6 L17.9 21.9 M46.1 50.1 L50.4 54.4 M50.4 17.6 L46.1 21.9 M17.9 50.1 L13.6 54.4 M22.1 12 L24.3 17.5 M39.7 54.5 L41.9 60 M8 26.1 L13.5 28.3 M50.5 43.7 L56 45.9 M8 45.9 L13.5 43.7 M50.5 28.3 L56 26.1 M22.1 60 L24.3 54.5 M39.7 17.5 L41.9 12"
                stroke="#011958"
                strokeWidth="1.5"
                strokeOpacity="0.11"
              />
              {/* Spokes & hub */}
              <circle cx="32" cy="36" r="7" fill="#b0d503" fillOpacity="0.2" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.15" />
              <circle cx="32" cy="36" r="2.2" fill="#011958" fillOpacity="0.16" />
              {/* Secondary smaller gear */}
              <circle cx="67" cy="14" r="12" stroke="#315b91" strokeWidth="1.25" strokeOpacity="0.13" />
              <path
                d="M67 -1 V3 M67 25 V29 M52 14 H56 M78 14 H82 M56.4 3.4 L59.2 6.2 M74.8 21.8 L77.6 24.6 M77.6 3.4 L74.8 6.2 M59.2 21.8 L56.4 24.6"
                stroke="#315b91"
                strokeWidth="1.2"
                strokeOpacity="0.12"
              />
              <circle cx="67" cy="14" r="4" stroke="#011958" strokeWidth="1.1" strokeOpacity="0.15" />
            </g>
          )}

          {/* ---- Detailed Conical Lab Flask (STEM / CSL) ---- */}
          {(domain === "all" || domain === "stem" || domain === "csl") && (
            <g transform="translate(274 28)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 4 H36 M21 4 V24 L6 56 A5 5 0 0 0 10.5 63 H43.5 A5 5 0 0 0 48 56 L33 24 V4" stroke="#011958" strokeWidth="1.35" strokeOpacity="0.12" />
              {/* Liquid fill & meniscus */}
              <path d="M12.5 44 Q27 40 41.5 44 L47 55.5 A4 4 0 0 1 43.3 61 H10.7 A4 4 0 0 1 7 55.5 Z" fill="#b0d503" fillOpacity="0.16" stroke="none" />
              <path d="M12.5 44 Q27 40 41.5 44" stroke="#315b91" strokeWidth="1.15" strokeOpacity="0.2" />
              {/* Graduation ticks */}
              <path d="M22 34 H26 M20 40 H24 M17 48 H22 M15 54 H19" stroke="#011958" strokeWidth="1" strokeOpacity="0.14" />
              {/* Bubbles */}
              <circle cx="29" cy="51" r="2.2" stroke="#011958" strokeWidth="1" strokeOpacity="0.16" />
              <circle cx="34" cy="36" r="1.6" stroke="#315b91" strokeWidth="1" strokeOpacity="0.15" />
              <circle cx="26" cy="18" r="1.4" fill="#b0d503" fillOpacity="0.35" />
            </g>
          )}

          {/* ---- Detailed 4-Rotor Drone Schematic ---- */}
          {(domain === "all" || domain === "robotics" || domain === "atl") && (
            <g transform="translate(134 150)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Diagonal arms */}
              <path d="M22 22 L68 68 M68 22 L22 68" stroke="#011958" strokeWidth="1.6" strokeOpacity="0.11" />
              {/* Central flight controller board */}
              <rect x="35" y="35" width="20" height="20" rx="4" fill="#fcfbf6" fillOpacity="0.45" stroke="#011958" strokeWidth="1.3" strokeOpacity="0.14" />
              <circle cx="45" cy="45" r="3" fill="#b0d503" fillOpacity="0.32" />
              {/* Four prop guards + spinning arcs */}
              {[
                [20, 20],
                [70, 20],
                [20, 70],
                [70, 70],
              ].map(([cx, cy]) => (
                <g key={`${cx}-${cy}`}>
                  <circle cx={cx} cy={cy} r="13" stroke="#315b91" strokeWidth="1" strokeOpacity="0.12" strokeDasharray="3 3" />
                  <circle cx={cx} cy={cy} r="4.2" fill="#fcfbf6" stroke="#011958" strokeWidth="1.15" strokeOpacity="0.14" />
                </g>
              ))}
            </g>
          )}

          {/* ---- Detailed IoT Telemetry & Wireless Signal Node ---- */}
          {(domain === "all" || domain === "iot" || domain === "ai") && (
            <g transform="translate(138 30)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 26 A20 20 0 0 1 56 26" stroke="#315b91" strokeWidth="1.25" strokeOpacity="0.14" />
              <path d="M28 31 A12 12 0 0 1 50 31" stroke="#315b91" strokeWidth="1.25" strokeOpacity="0.16" />
              <circle cx="39" cy="37" r="3.5" fill="#b0d503" fillOpacity="0.38" stroke="#011958" strokeWidth="1.1" strokeOpacity="0.16" />
              <line x1="39" y1="41" x2="39" y2="54" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.12" />
              <rect x="25" y="54" width="28" height="14" rx="3" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.11" />
              {/* Mini waveform inside telemetry pod */}
              <path d="M29 61 H33 L35 57 L38 65 L41 59 L44 61 H49" stroke="#315b91" strokeWidth="1.1" strokeOpacity="0.18" />
            </g>
          )}

          {/* ---- Detailed Neural Network Cluster (AI) ---- */}
          {(domain === "all" || domain === "ai" || domain === "stem") && (
            <g transform="translate(130 282)" fill="none" strokeLinecap="round">
              <g stroke="#315b91" strokeWidth="1" strokeOpacity="0.12">
                <line x1="10" y1="12" x2="40" y2="4" />
                <line x1="10" y1="12" x2="40" y2="26" />
                <line x1="10" y1="34" x2="40" y2="4" />
                <line x1="10" y1="34" x2="40" y2="26" />
                <line x1="10" y1="34" x2="40" y2="48" />
                <line x1="40" y1="4" x2="70" y2="20" />
                <line x1="40" y1="26" x2="70" y2="20" />
                <line x1="40" y1="48" x2="70" y2="38" />
              </g>
              <circle cx="10" cy="12" r="3.4" fill="#fcfbf6" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.15" />
              <circle cx="10" cy="34" r="3.4" fill="#fcfbf6" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.15" />
              <circle cx="40" cy="4" r="3.4" fill="#b0d503" fillOpacity="0.32" stroke="#011958" strokeWidth="1.1" strokeOpacity="0.16" />
              <circle cx="40" cy="26" r="4" fill="#b0d503" fillOpacity="0.22" stroke="#315b91" strokeWidth="1.2" strokeOpacity="0.18" />
              <circle cx="40" cy="48" r="3.4" fill="#fcfbf6" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.15" />
              <circle cx="70" cy="20" r="3.8" fill="#315b91" fillOpacity="0.2" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.16" />
              <circle cx="70" cy="38" r="3.4" fill="#fcfbf6" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.15" />
            </g>
          )}

          {/* ---- Detailed Isometric 3D-Printed Cube & Nozzle Guide ---- */}
          {(domain === "all" || domain === "atl") && (
            <g transform="translate(274 128)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M28 16 L50 28 V52 L28 64 L6 52 V28 Z" fill="#fcfbf6" fillOpacity="0.3" stroke="#011958" strokeWidth="1.35" strokeOpacity="0.12" />
              <path d="M6 28 L28 40 L50 28 M28 40 V64" stroke="#315b91" strokeWidth="1.1" strokeOpacity="0.15" />
              {/* Layer lines on left face */}
              <path d="M6 36 L28 48 M6 44 L28 56" stroke="#b0d503" strokeWidth="1.2" strokeOpacity="0.28" />
              {/* Tiny nozzle hint above */}
              <path d="M24 2 H32 L28 11 Z" fill="#315b91" fillOpacity="0.14" stroke="#011958" strokeWidth="1" strokeOpacity="0.15" />
            </g>
          )}

          {/* ---- CSL Botanical Leaf & Sector Pie Motif ---- */}
          {domain === "csl" && (
            <g transform="translate(36 128)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 46 C8 22 34 12 44 20 C50 32 34 54 8 46 Z" fill="#b0d503" fillOpacity="0.18" stroke="#011958" strokeWidth="1.25" strokeOpacity="0.14" />
              <path d="M8 46 L38 24 M18 39 V31 M27 32 H34" stroke="#315b91" strokeWidth="1" strokeOpacity="0.16" />
            </g>
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function DomainBackdrop({
  domain = "all",
  surface = "ivory",
  className = "",
  children,
}: DomainBackdropProps) {
  const bg =
    surface === "white"
      ? "bg-cream"
      : surface === "ivory-deep"
        ? "bg-ivory-deep"
        : "bg-ivory";

  return (
    <div className={`relative overflow-hidden ${bg} ${className}`}>
      <DomainTile domain={domain} />
      {/* Gentle central radial ivory glow keeps headlines & cards effortless to read */}
      <div aria-hidden="true" className="backdrop-spotlight pointer-events-none absolute inset-0" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
