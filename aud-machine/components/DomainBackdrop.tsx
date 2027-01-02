import type { ReactNode } from "react";

export type BackdropDomain = "all" | "stem" | "robotics" | "iot" | "ai" | "csl" | "atl";
export type BackdropSurface = "white" | "ivory";

type DomainBackdropProps = {
  domain?: BackdropDomain;
  surface?: BackdropSurface;
  className?: string;
  children: ReactNode;
};

// Pure decorative repeating tile SVGs (aria-hidden, low opacity so copy stays crisp).
// Colors strictly from AUD Machine palette: navy #011958, steel #315b91, lime #b0d503.
function DomainTile({ domain }: { domain: BackdropDomain }) {
  const id = `aud-tile-${domain}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} width="240" height="240" patternUnits="userSpaceOnUse">
          {/* Subtle circuit dot grid shared across all domains */}
          <circle cx="12" cy="12" r="1.5" fill="#011958" fillOpacity="0.07" />
          <circle cx="132" cy="12" r="1.5" fill="#315b91" fillOpacity="0.08" />
          <circle cx="12" cy="132" r="1.5" fill="#315b91" fillOpacity="0.08" />
          <circle cx="132" cy="132" r="1.5" fill="#b0d503" fillOpacity="0.22" />

          {/* Corner trace */}
          <path
            d="M20 20 H54 L66 32"
            fill="none"
            stroke="#315b91"
            strokeWidth="1.5"
            strokeOpacity="0.08"
            strokeLinecap="round"
          />

          {(domain === "all" || domain === "stem") && (
            <g fill="none" stroke="#011958" strokeWidth="1.6" strokeOpacity="0.06" strokeLinecap="round" strokeLinejoin="round">
              {/* Compass / ruler triangle */}
              <path d="M40 96 L78 96 L40 58 Z" />
              <path d="M48 88 L62 88 L48 74 Z" stroke="#315b91" strokeOpacity="0.08" />
              {/* Beaker / science flask */}
              <path d="M168 42 H182 M171 42 V56 L159 76 H191 L179 56 V42" />
              <line x1="164" y1="68" x2="186" y2="68" stroke="#b0d503" strokeOpacity="0.28" strokeWidth="2" />
              {/* Bar magnet */}
              <path d="M84 188 V168 A12 12 0 0 1 108 168 V188" />
              <line x1="84" y1="181" x2="90" y2="181" />
              <line x1="102" y1="181" x2="108" y2="181" />
            </g>
          )}

          {(domain === "all" || domain === "robotics" || domain === "csl") && (
            <g fill="none" stroke="#011958" strokeWidth="1.6" strokeOpacity="0.06" strokeLinecap="round" strokeLinejoin="round">
              {/* Spur gear */}
              <circle cx="192" cy="182" r="14" />
              <circle cx="192" cy="182" r="6" stroke="#b0d503" strokeOpacity="0.32" strokeWidth="2" />
              <path d="M192 162 V167 M192 197 V202 M172 182 H177 M207 182 H212 M178 168 L181.5 171.5 M202.5 192.5 L206 196 M206 168 L202.5 171.5 M181.5 192.5 L178 196" />
              {/* Microcontroller chip */}
              <rect x="34" y="160" width="28" height="28" rx="4" />
              <rect x="41" y="167" width="14" height="14" rx="2" stroke="#315b91" strokeOpacity="0.09" />
              <path d="M40 155 V160 M48 155 V160 M56 155 V160 M40 188 V193 M48 188 V193 M56 188 V193 M29 166 H34 M29 174 H34 M29 182 H34 M62 166 H67 M62 174 H67 M62 182 H67" />
            </g>
          )}

          {(domain === "all" || domain === "iot") && (
            <g fill="none" stroke="#315b91" strokeWidth="1.6" strokeOpacity="0.09" strokeLinecap="round">
              {/* Wi-Fi / telemetry arcs */}
              <path d="M110 70 A22 22 0 0 1 142 70" />
              <path d="M116 76 A14 14 0 0 1 136 76" />
              <circle cx="126" cy="83" r="3" fill="#b0d503" fillOpacity="0.35" stroke="none" />
              {/* Connected nodes */}
              <circle cx="152" cy="144" r="3.5" />
              <circle cx="178" cy="126" r="3.5" />
              <circle cx="198" cy="140" r="3.5" />
              <path d="M155 142 L175 128 M181 128 L195 138" />
            </g>
          )}

          {(domain === "all" || domain === "ai") && (
            <g fill="none" stroke="#011958" strokeWidth="1.4" strokeOpacity="0.065">
              {/* Mini neural network */}
              <line x1="82" y1="54" x2="104" y2="44" />
              <line x1="82" y1="54" x2="104" y2="64" />
              <line x1="82" y1="74" x2="104" y2="44" />
              <line x1="82" y1="74" x2="104" y2="64" />
              <line x1="104" y1="44" x2="124" y2="54" />
              <line x1="104" y1="64" x2="124" y2="54" />
              <circle cx="82" cy="54" r="3.2" fill="#faf9f5" />
              <circle cx="82" cy="74" r="3.2" fill="#faf9f5" />
              <circle cx="104" cy="44" r="3.2" fill="#b0d503" fillOpacity="0.38" />
              <circle cx="104" cy="64" r="3.2" fill="#faf9f5" />
              <circle cx="124" cy="54" r="3.2" fill="#315b91" fillOpacity="0.22" />
            </g>
          )}

          {(domain === "csl") && (
            <g fill="none" stroke="#011958" strokeWidth="1.6" strokeOpacity="0.065" strokeLinecap="round" strokeLinejoin="round">
              {/* Leaf / hydroponics (Life forms) */}
              <path d="M126 112 C126 94 146 92 148 104 C150 116 134 124 126 112 Z" />
              <path d="M126 112 L141 101" stroke="#b0d503" strokeOpacity="0.38" strokeWidth="1.8" />
              {/* Pie / budget motif (Human services) */}
              <circle cx="84" cy="60" r="14" />
              <path d="M84 60 L84 46 M84 60 L96 66" />
            </g>
          )}

          {(domain === "atl" || domain === "all") && (
            <g fill="none" stroke="#011958" strokeWidth="1.5" strokeOpacity="0.06" strokeLinejoin="round">
              {/* Isometric 3D print cube */}
              <path d="M206 94 L224 104 V124 L206 134 L188 124 V104 Z" />
              <path d="M188 104 L206 114 L224 104 M206 114 V134" stroke="#315b91" strokeOpacity="0.08" />
            </g>
          )}

          {domain === "atl" && (
            <g fill="none" stroke="#011958" strokeWidth="1.6" strokeOpacity="0.065" strokeLinecap="round">
              {/* Idea lightbulb */}
              <path d="M122 50 A12 12 0 1 1 106 66 V72 H120 V66" />
              <line x1="108" y1="77" x2="118" y2="77" stroke="#b0d503" strokeOpacity="0.4" strokeWidth="2" />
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
  const bg = surface === "white" ? "bg-white" : "bg-ivory";

  return (
    <div className={`relative overflow-hidden ${bg} ${className}`}>
      <DomainTile domain={domain} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
