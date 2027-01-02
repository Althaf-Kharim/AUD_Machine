"use client";

import { useState } from "react";

export type MotionVariant = "ecosystem" | "robotics" | "iot" | "ai" | "atl";

type DomainMotionGraphicProps = {
  variant: MotionVariant;
  eyebrow?: string;
  title?: string;
  caption?: string;
  className?: string;
};

const defaultMeta: Record<MotionVariant, { eyebrow: string; title: string; caption: string }> = {
  ecosystem: {
    eyebrow: "Animated learning flow",
    title: "How every AUD Machine concept comes alive",
    caption: "Vector motion diagram showing our hands-on progression from observation to real systems.",
  },
  robotics: {
    eyebrow: "Motion illustration",
    title: "Kinematics, gears & servo control",
    caption: "Animated diagram of articulated joints and meshing spur gears taught in Robotics & Mechanics.",
  },
  iot: {
    eyebrow: "Motion illustration",
    title: "Sensor data to connected dashboards",
    caption: "Animated diagram of live environmental sensing, wireless transfer and real-time visualisation.",
  },
  ai: {
    eyebrow: "Motion illustration",
    title: "Signal flow inside neural networks",
    caption: "Animated diagram illustrating how layers process inputs and patterns during AI projects.",
  },
  atl: {
    eyebrow: "Motion illustration",
    title: "Layer-by-layer 3D prototyping",
    caption: "Animated diagram showing iterative design, slicing and fabrication in ATL & Makerspace zones.",
  },
};

export default function DomainMotionGraphic({
  variant,
  eyebrow,
  title,
  caption,
  className = "",
}: DomainMotionGraphicProps) {
  const [paused, setPaused] = useState(false);
  const meta = defaultMeta[variant];

  return (
    <div
      className={`overflow-hidden rounded-xl border-2 border-navy bg-white shadow-[5px_5px_0_0_var(--color-navy)] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-navy/10 bg-ivory px-5 py-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-steel">
            {eyebrow ?? meta.eyebrow}
          </p>
          <p className="font-heading text-base font-bold text-navy sm:text-lg">
            {title ?? meta.title}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="rounded-lg border-2 border-navy bg-white px-3 py-1 text-xs font-semibold text-navy hover:bg-haze"
        >
          {paused ? "Play animation" : "Pause"}
        </button>
      </div>

      <div className={`bg-white p-4 sm:p-6 ${paused ? "aud-paused" : ""}`}>
        {variant === "ecosystem" && <EcosystemSvg />}
        {variant === "robotics" && <RoboticsSvg />}
        {variant === "iot" && <IotSvg />}
        {variant === "ai" && <AiSvg />}
        {variant === "atl" && <AtlSvg />}
      </div>

      <p className="border-t border-navy/10 bg-ivory px-5 py-2.5 text-xs text-ink/80">
        {caption ?? meta.caption}
      </p>
    </div>
  );
}

function EcosystemSvg() {
  const steps = [
    { x: 90, label: "Explore", sub: "Questions & mechanics", color: "#315b91" },
    { x: 255, label: "Build", sub: "Circuits & structures", color: "#011958" },
    { x: 420, label: "Connect", sub: "Sensors & IoT", color: "#315b91" },
    { x: 585, label: "Code & AI", sub: "Logic & models", color: "#011958" },
    { x: 750, label: "Showcase", sub: "Real prototypes", color: "#b0d503" },
  ];

  return (
    <svg viewBox="0 0 840 190" role="img" aria-label="Animated learning progression from Explore to Build, Connect, Code and AI, and Showcase" className="h-auto w-full">
      <rect x="0" y="0" width="840" height="190" rx="12" fill="#faf9f5" />
      {/* Base bus track */}
      <line x1="90" y1="84" x2="750" y2="84" stroke="#a9c6e8" strokeWidth="10" strokeLinecap="round" />
      {/* Animated lime signal stream */}
      <line x1="90" y1="84" x2="750" y2="84" stroke="#b0d503" strokeWidth="6" strokeLinecap="round" className="aud-flow-dash" />

      {steps.map((s, i) => (
        <g key={s.label}>
          <circle
            cx={s.x}
            cy={84}
            r={30}
            fill="none"
            stroke="#b0d503"
            strokeWidth="2.5"
            className="aud-pulse-ring"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
          <circle cx={s.x} cy={84} r="28" fill="#ffffff" stroke="#011958" strokeWidth="3" />
          <circle cx={s.x} cy={84} r="10" fill={s.color} />
          <text
            x={s.x}
            y="142"
            textAnchor="middle"
            fill="#011958"
            fontSize="15"
            fontWeight="700"
            fontFamily="var(--font-heading)"
          >
            {s.label}
          </text>
          <text
            x={s.x}
            y="162"
            textAnchor="middle"
            fill="#303846"
            fontSize="11.5"
            fontFamily="var(--font-body)"
          >
            {s.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function RoboticsSvg() {
  return (
    <svg viewBox="0 0 420 220" role="img" aria-label="Animated meshing gears and articulated robotic arm diagram" className="h-auto w-full">
      <rect width="420" height="220" rx="10" fill="#faf9f5" />
      {/* Left: Meshing gears */}
      <g className="aud-spin-cw">
        <circle cx="290" cy="122" r="42" fill="#ffffff" stroke="#011958" strokeWidth="4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect
            key={deg}
            x="284"
            y="70"
            width="12"
            height="14"
            rx="2"
            fill="#011958"
            transform={`rotate(${deg} 290 122)`}
          />
        ))}
        <circle cx="290" cy="122" r="14" fill="#b0d503" stroke="#011958" strokeWidth="3" />
      </g>

      <g className="aud-spin-ccw">
        <circle cx="352" cy="76" r="24" fill="#eaf1f8" stroke="#315b91" strokeWidth="3" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <rect
            key={deg}
            x="348"
            y="45"
            width="8"
            height="10"
            rx="1.5"
            fill="#315b91"
            transform={`rotate(${deg} 352 76)`}
          />
        ))}
        <circle cx="352" cy="76" r="8" fill="#ffffff" stroke="#011958" strokeWidth="2.5" />
      </g>

      {/* Right/Center: Articulated robotic arm */}
      <rect x="76" y="176" width="88" height="20" rx="6" fill="#011958" />
      <g className="aud-arm-primary">
        <line x1="120" y1="180" x2="120" y2="108" stroke="#315b91" strokeWidth="14" strokeLinecap="round" />
        <g className="aud-arm-secondary">
          <line x1="120" y1="108" x2="188" y2="78" stroke="#011958" strokeWidth="10" strokeLinecap="round" />
          <circle cx="188" cy="78" r="10" fill="#b0d503" stroke="#011958" strokeWidth="2.5" />
          <path d="M196 72 L212 64 M196 84 L212 92" stroke="#011958" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx="120" cy="108" r="11" fill="#ffffff" stroke="#011958" strokeWidth="3" />
      </g>
      <circle cx="120" cy="180" r="13" fill="#b0d503" stroke="#011958" strokeWidth="3" />
      <text x="20" y="30" fill="#011958" fontSize="13" fontWeight="700" fontFamily="var(--font-heading)">
        SERVO + GEAR DRIVE
      </text>
    </svg>
  );
}

function IotSvg() {
  const bars = [
    { x: 288, h: 42, delay: "0s", fill: "#315b91" },
    { x: 308, h: 66, delay: "0.3s", fill: "#011958" },
    { x: 328, h: 52, delay: "0.6s", fill: "#b0d503" },
    { x: 348, h: 78, delay: "0.9s", fill: "#315b91" },
    { x: 368, h: 60, delay: "1.2s", fill: "#011958" },
  ];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label="Animated IoT sensor node sending wireless packets to a live bar readout" className="h-auto w-full">
      <rect width="420" height="220" rx="10" fill="#faf9f5" />
      {/* Sensor box */}
      <rect x="28" y="84" width="84" height="68" rx="10" fill="#ffffff" stroke="#011958" strokeWidth="3" />
      <circle cx="70" cy="114" r="14" fill="#eaf1f8" stroke="#315b91" strokeWidth="2.5" />
      <circle cx="70" cy="114" r="6" fill="#e85b50" />
      <text x="70" y="142" textAnchor="middle" fill="#011958" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading)">
        SENSOR
      </text>

      {/* Signal trace */}
      <path d="M112 118 H186" stroke="#a9c6e8" strokeWidth="6" strokeLinecap="round" />
      <path d="M112 118 H186" stroke="#b0d503" strokeWidth="3" strokeLinecap="round" className="aud-flow-dash" />

      {/* Center Wi-Fi pulse node */}
      <circle cx="204" cy="118" r="24" fill="none" stroke="#b0d503" strokeWidth="2.5" className="aud-pulse-ring" />
      <circle cx="204" cy="118" r="22" fill="#011958" />
      <path d="M193 114 A15 15 0 0 1 215 114" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M197 120 A9 9 0 0 1 211 120" fill="none" stroke="#b0d503" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="204" cy="126" r="2.8" fill="#ffffff" />

      {/* Trace to dashboard */}
      <path d="M226 118 H268" stroke="#a9c6e8" strokeWidth="6" strokeLinecap="round" />
      <path d="M226 118 H268" stroke="#b0d503" strokeWidth="3" strokeLinecap="round" className="aud-flow-dash" />

      {/* Dashboard panel */}
      <rect x="268" y="54" width="128" height="122" rx="10" fill="#ffffff" stroke="#011958" strokeWidth="3" />
      <line x1="280" y1="74" x2="340" y2="74" stroke="#a9c6e8" strokeWidth="5" strokeLinecap="round" />
      {bars.map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={162 - b.h}
          width="13"
          height={b.h}
          rx="3"
          fill={b.fill}
          className="aud-bar"
          style={{ animationDelay: b.delay }}
        />
      ))}
      <text x="20" y="30" fill="#011958" fontSize="13" fontWeight="700" fontFamily="var(--font-heading)">
        IOT TELEMETRY
      </text>
    </svg>
  );
}

function AiSvg() {
  const input = [64, 112, 160];
  const hidden = [52, 92, 132, 172];
  const output = [86, 138];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label="Animated neural network signal propagation diagram" className="h-auto w-full">
      <rect width="420" height="220" rx="10" fill="#faf9f5" />

      {/* Input scan box */}
      <rect x="26" y="48" width="54" height="124" rx="8" fill="#ffffff" stroke="#011958" strokeWidth="2.5" />
      <line x1="32" y1="110" x2="74" y2="110" stroke="#b0d503" strokeWidth="3" className="aud-scan" />

      {/* Connections */}
      {input.map((y1) =>
        hidden.map((y2) => (
          <line key={`ih-${y1}-${y2}`} x1="126" y1={y1} x2="224" y2={y2} stroke="#a9c6e8" strokeWidth="2" />
        )),
      )}
      {hidden.map((y1) =>
        output.map((y2) => (
          <line key={`ho-${y1}-${y2}`} x1="224" y1={y1} x2="322" y2={y2} stroke="#315b91" strokeOpacity="0.4" strokeWidth="2" />
        )),
      )}

      {/* Active flowing highlight paths */}
      <path d="M126 112 L224 92 L322 86" fill="none" stroke="#b0d503" strokeWidth="3" className="aud-flow-dash" />
      <path d="M126 64 L224 132 L322 138" fill="none" stroke="#011958" strokeWidth="2.2" className="aud-flow-dash" />

      {/* Nodes */}
      {input.map((y, i) => (
        <circle key={`in-${y}`} cx="126" cy={y} r="10" fill="#ffffff" stroke="#011958" strokeWidth="3" className="aud-node-pulse" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      {hidden.map((y, i) => (
        <circle key={`hd-${y}`} cx="224" cy={y} r="10" fill="#b0d503" stroke="#011958" strokeWidth="2.5" className="aud-node-pulse" style={{ animationDelay: `${0.4 + i * 0.2}s` }} />
      ))}
      {output.map((y, i) => (
        <circle key={`out-${y}`} cx="322" cy={y} r="12" fill="#011958" stroke="#b0d503" strokeWidth="3" className="aud-node-pulse" style={{ animationDelay: `${0.9 + i * 0.35}s` }} />
      ))}

      <text x="348" y="91" fill="#011958" fontSize="11" fontWeight="700" fontFamily="var(--font-heading)">CLASS A</text>
      <text x="348" y="143" fill="#315b91" fontSize="11" fontWeight="700" fontFamily="var(--font-heading)">CLASS B</text>
      <text x="20" y="30" fill="#011958" fontSize="13" fontWeight="700" fontFamily="var(--font-heading)">
        AI MODEL LAYERS
      </text>
    </svg>
  );
}

function AtlSvg() {
  const layers = [174, 160, 146, 132, 118, 104];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label="Animated 3D printer gantry building layered prototype cube" className="h-auto w-full">
      <rect width="420" height="220" rx="10" fill="#faf9f5" />
      {/* Printer frame */}
      <rect x="64" y="42" width="292" height="150" rx="10" fill="#ffffff" stroke="#011958" strokeWidth="4" />
      {/* Print bed */}
      <rect x="108" y="176" width="204" height="10" rx="3" fill="#011958" />

      {/* Stacked filament layers */}
      {layers.map((y, i) => (
        <rect
          key={y}
          x="148"
          y={y - 10}
          width="124"
          height="10"
          rx="3"
          fill={i % 2 === 0 ? "#011958" : "#b0d503"}
          className="aud-layer"
          style={{ animationDelay: `${i * 0.32}s` }}
        />
      ))}

      {/* Moving gantry rail + nozzle */}
      <line x1="72" y1="74" x2="348" y2="74" stroke="#a9c6e8" strokeWidth="5" />
      <g className="aud-printhead">
        <rect x="194" y="58" width="32" height="28" rx="4" fill="#315b91" stroke="#011958" strokeWidth="2.5" />
        <polygon points="203,86 217,86 210,100" fill="#e85b50" />
      </g>

      <circle cx="332" cy="58" r="5" fill="#b0d503" className="aud-node-pulse" />
      <text x="80" y="30" fill="#011958" fontSize="13" fontWeight="700" fontFamily="var(--font-heading)">
        3D PROTOTYPING &amp; TINKERING
      </text>
    </svg>
  );
}
