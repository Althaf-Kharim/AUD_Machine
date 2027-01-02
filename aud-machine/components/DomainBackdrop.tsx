import type { ReactNode } from "react";

export type BackdropDomain = "all" | "stem" | "robotics" | "iot" | "ai" | "csl" | "atl";
export type BackdropSurface = "white" | "ivory";

type DomainBackdropProps = {
  domain?: BackdropDomain;
  surface?: BackdropSurface;
  className?: string;
  children: ReactNode;
};

// Pure decorative repeating tile SVGs (aria-hidden).
// Tuned to ultra-quiet editorial opacity so text and photography always stay calm and crisp.
function DomainTile({ domain }: { domain: BackdropDomain }) {
  const id = `aud-tile-${domain}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={id} width="280" height="280" patternUnits="userSpaceOnUse">
          {/* Minimal quiet dot accents */}
          <circle cx="24" cy="24" r="1.4" fill="#011958" fillOpacity="0.04" />
          <circle cx="164" cy="24" r="1.4" fill="#315b91" fillOpacity="0.045" />
          <circle cx="24" cy="164" r="1.4" fill="#315b91" fillOpacity="0.045" />
          <circle cx="164" cy="164" r="1.6" fill="#b0d503" fillOpacity="0.14" />

          {(domain === "all" || domain === "stem") && (
            <g fill="none" stroke="#011958" strokeWidth="1.25" strokeOpacity="0.038" strokeLinecap="round" strokeLinejoin="round">
              <path d="M56 112 L92 112 L56 76 Z" />
              <path d="M196 54 H210 M199 54 V68 L187 86 H219 L207 68 V54" />
              <line x1="192" y1="79" x2="214" y2="79" stroke="#b0d503" strokeOpacity="0.14" strokeWidth="1.6" />
              <path d="M104 218 V198 A12 12 0 0 1 128 198 V218" />
            </g>
          )}

          {(domain === "all" || domain === "robotics" || domain === "csl") && (
            <g fill="none" stroke="#011958" strokeWidth="1.25" strokeOpacity="0.038" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="222" cy="212" r="14" />
              <circle cx="222" cy="212" r="6" stroke="#b0d503" strokeOpacity="0.15" strokeWidth="1.5" />
              <path d="M222 192 V197 M222 227 V232 M202 212 H207 M237 212 H242" />
              <rect x="46" y="186" width="26" height="26" rx="4" />
              <rect x="53" y="193" width="12" height="12" rx="2" stroke="#315b91" strokeOpacity="0.045" />
            </g>
          )}

          {(domain === "all" || domain === "iot") && (
            <g fill="none" stroke="#315b91" strokeWidth="1.25" strokeOpacity="0.05" strokeLinecap="round">
              <path d="M132 84 A20 20 0 0 1 160 84" />
              <path d="M138 90 A12 12 0 0 1 154 90" />
              <circle cx="146" cy="96" r="2.2" fill="#b0d503" fillOpacity="0.16" stroke="none" />
              <circle cx="176" cy="166" r="3" />
              <circle cx="202" cy="148" r="3" />
              <circle cx="222" cy="162" r="3" />
              <path d="M179 164 L199 150 M205 150 L219 160" />
            </g>
          )}

          {(domain === "all" || domain === "ai") && (
            <g fill="none" stroke="#011958" strokeWidth="1.15" strokeOpacity="0.036">
              <line x1="94" y1="68" x2="116" y2="58" />
              <line x1="94" y1="68" x2="116" y2="78" />
              <line x1="94" y1="88" x2="116" y2="58" />
              <line x1="94" y1="88" x2="116" y2="78" />
              <line x1="116" y1="58" x2="136" y2="68" />
              <line x1="116" y1="78" x2="136" y2="68" />
              <circle cx="94" cy="68" r="2.6" fill="none" />
              <circle cx="94" cy="88" r="2.6" fill="none" />
              <circle cx="116" cy="58" r="2.6" fill="#b0d503" fillOpacity="0.18" />
              <circle cx="116" cy="78" r="2.6" fill="none" />
              <circle cx="136" cy="68" r="2.6" fill="#315b91" fillOpacity="0.12" />
            </g>
          )}

          {domain === "csl" && (
            <g fill="none" stroke="#011958" strokeWidth="1.25" strokeOpacity="0.038" strokeLinecap="round" strokeLinejoin="round">
              <path d="M148 132 C148 114 168 112 170 124 C172 136 156 144 148 132 Z" />
              <circle cx="98" cy="74" r="13" />
              <path d="M98 74 L98 61 M98 74 L109 80" />
            </g>
          )}

          {(domain === "atl" || domain === "all") && (
            <g fill="none" stroke="#011958" strokeWidth="1.2" strokeOpacity="0.035" strokeLinejoin="round">
              <path d="M236 112 L252 121 V139 L236 148 L220 139 V121 Z" />
              <path d="M220 121 L236 130 L252 121 M236 130 V148" />
            </g>
          )}

          {domain === "atl" && (
            <g fill="none" stroke="#011958" strokeWidth="1.25" strokeOpacity="0.038" strokeLinecap="round">
              <path d="M138 64 A11 11 0 1 1 124 79 V84 H136 V79" />
              <line x1="126" y1="89" x2="134" y2="89" stroke="#b0d503" strokeOpacity="0.16" strokeWidth="1.6" />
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
