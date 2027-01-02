"use client";

import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

type FlowStage = {
  id: string;
  step: string;
  label: string;
  shortSub: string;
  headline: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  artifact: string;
  accent: string;
  cx: number;
};

const stages: FlowStage[] = [
  {
    id: "explore",
    step: "01",
    label: "Explore",
    shortSub: "Questions & mechanics",
    headline: "Spark curiosity with real-world inquiry",
    summary:
      "Every session opens with an everyday phenomenon or challenge—students predict, observe, and sketch how things behave before touching any electronics.",
    deliverables: [
      "Problem prompt & prediction sheet",
      "Concept sketch or free-body diagram",
      "Team hypothesis discussion",
    ],
    tools: ["Everyday objects", "Ramps & weights", "Measuring tools", "Magnets"],
    artifact: "Annotated concept notebook entry",
    accent: "#315b91",
    cx: 100,
  },
  {
    id: "build",
    step: "02",
    label: "Build",
    shortSub: "Circuits & structures",
    headline: "Turn sketches into physical working models",
    summary:
      "Students assemble structures, linkages, breadboard circuits, and CAD parts safely—learning how real tolerances, polarity, and mechanics interact.",
    deliverables: [
      "Assembled mechanical or circuit base",
      "Safety & wiring continuity check",
      "Iterative redesign notes",
    ],
    tools: ["Breadboards", "Gears & fasteners", "LEDs & motors", "3D-printed parts"],
    artifact: "Functional benchtop prototype",
    accent: "#011958",
    cx: 280,
  },
  {
    id: "connect",
    step: "03",
    label: "Connect",
    shortSub: "Sensors & IoT",
    headline: "Give prototypes real-world awareness",
    summary:
      "Learners wire distance, light, motion, and environmental sensors to microcontrollers so systems measure live conditions and exchange telemetry.",
    deliverables: [
      "Calibrated sensor input readings",
      "Pin-map & circuit documentation",
      "Live threshold test log",
    ],
    tools: ["Microcontrollers", "Ultrasonic & DHT sensors", "Soil probes", "OLED displays"],
    artifact: "Sensor-driven monitoring rig",
    accent: "#315b91",
    cx: 460,
  },
  {
    id: "code-ai",
    step: "04",
    label: "Code & AI",
    shortSub: "Logic & models",
    headline: "Program intelligence, decisions & data",
    summary:
      "Using block coding, Arduino C++, Python, or introductory computer vision, students write control logic and observe how models classify real inputs.",
    deliverables: [
      "Debugged control or sensor script",
      "Logged data chart or model test",
      "Edge-case failure analysis",
    ],
    tools: ["Block coding", "Arduino IDE", "Python charts", "Webcam vision tools"],
    artifact: "Programmed logic & test report",
    accent: "#011958",
    cx: 640,
  },
  {
    id: "showcase",
    step: "05",
    label: "Showcase",
    shortSub: "Real prototypes",
    headline: "Present, explain & iterate for impact",
    summary:
      "Students demonstrate working builds to peers, teachers, and parents—articulating engineering trade-offs, SDG links, and next-version improvements.",
    deliverables: [
      "Live working demonstration",
      "2-minute design pitch & Q&A",
      "Reflection & peer feedback card",
    ],
    tools: ["Demo arena", "Display boards", "Presentation deck", "Feedback rubric"],
    artifact: "Exhibition-ready student showcase",
    accent: "#b0d503",
    cx: 820,
  },
];

const AUTO_ADVANCE_MS = 4400;

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

function StageIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#011958" : "#315b91";
  switch (id) {
    case "explore":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-2" r="9" />
          <path d="M6.5 4.5 L12 10" />
          <circle cx="0" cy="-2" r="2.2" fill={active ? "#b0d503" : "none"} stroke="none" />
        </g>
      );
    case "build":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="6" fill={active ? "#b0d503" : "none"} fillOpacity="0.45" />
          <path d="M0 -11 V-8 M0 8 V11 M-11 0 H-8 M8 0 H11 M-7.5 -7.5 L-5.5 -5.5 M5.5 5.5 L7.5 7.5 M7.5 -7.5 L5.5 -5.5 M-5.5 5.5 L-7.5 7.5" />
        </g>
      );
    case "connect":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-10 -2 A13 13 0 0 1 10 -2" />
          <path d="M-6 3 A8 8 0 0 1 6 3" />
          <circle cx="0" cy="8" r="2.6" fill={active ? "#b0d503" : stroke} stroke="none" />
        </g>
      );
    case "code-ai":
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-6 -6 L-11 0 L-6 6" />
          <path d="M6 -6 L11 0 L6 6" />
          <path d="M2 -8 L-2 8" stroke={active ? "#b0d503" : stroke} />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -10 L3 -3 L10 -3 L4.5 1.5 L6.5 9 L0 4.5 L-6.5 9 L-4.5 1.5 L-10 -3 L-3 -3 Z" fill={active ? "#b0d503" : "none"} />
        </g>
      );
  }
}

export default function LearningFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const isPlaying = !paused && !interacted && !reducedMotion;
  const activeStage = stages[activeIndex] ?? stages[0];
  const progressEndX = activeStage.cx;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectStage = useCallback((idx: number, pauseAuto = true) => {
    setActiveIndex(idx);
    if (pauseAuto) setInteracted(true);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (activeIndex + 1) % stages.length;
    else if (event.key === "ArrowLeft")
      nextIdx = (activeIndex - 1 + stages.length) % stages.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = stages.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      selectStage(nextIdx, true);
      const targetBtn = document.getElementById(`flow-tab-${stages[nextIdx].id}`);
      targetBtn?.focus();
    }
  };

  const togglePlay = () => {
    if (paused || interacted) {
      setPaused(false);
      setInteracted(false);
    } else {
      setPaused(true);
    }
  };

  return (
    <section
      id="learning-flow"
      className="scroll-mt-20 bg-transparent"
      aria-labelledby="learning-flow-heading"
    >
      <div className="aud-shell py-14 lg:py-20">
        <div className="overflow-hidden rounded-3xl border border-navy/15 bg-white shadow-[0_22px_50px_-28px_rgba(1,25,88,0.22)]">
          {/* Header bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 bg-ivory px-6 py-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
                Animated learning flow · Interactive 5-stage pipeline
              </p>
              <h2
                id="learning-flow-heading"
                className="mt-1 text-2xl sm:text-3xl"
              >
                How every AUD Machine concept comes alive
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden rounded-full border border-navy/12 bg-white px-3 py-1 font-heading text-xs font-semibold text-steel sm:inline-block">
                Click, hover, or use ← → keys
              </span>
              <button
                type="button"
                onClick={togglePlay}
                aria-pressed={!isPlaying}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-navy/20 bg-white px-4 py-1.5 font-heading text-xs font-bold text-navy transition hover:border-navy hover:bg-lime/20"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? "bg-lime ring-2 ring-navy/30" : "bg-steel/50"
                  }`}
                />
                {isPlaying ? "Pause flow" : "Play flow"}
              </button>
            </div>
          </div>

          {/* Interactive animated SVG circuit stage */}
          <div
            className={`relative bg-gradient-to-b from-white via-ivory/40 to-white px-4 py-6 sm:px-8 sm:py-8 ${
              isPlaying ? "" : "aud-paused"
            }`}
          >
            <svg
              viewBox="0 0 920 215"
              className="hidden h-auto w-full md:block"
              role="img"
              aria-label={`Learning flow diagram highlighting stage ${activeStage.step}: ${activeStage.label}`}
            >
              <defs>
                <linearGradient id="audFlowGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#315b91" />
                  <stop offset="50%" stopColor="#011958" />
                  <stop offset="100%" stopColor="#b0d503" />
                </linearGradient>
                <filter id="audPulseGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft drafting track */}
              <rect x="30" y="16" width="860" height="184" rx="22" fill="#faf9f5" stroke="#011958" strokeOpacity="0.06" />

              {/* Base rail */}
              <line x1="100" y1="92" x2="820" y2="92" stroke="#a9c6e8" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.6" />

              {/* Active progress rail */}
              <line
                x1="100"
                y1="92"
                x2={progressEndX}
                y2="92"
                stroke="url(#audFlowGrad)"
                strokeWidth="10"
                strokeLinecap="round"
                style={{ transition: "x2 450ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              />

              {/* Flowing dashed energy stream */}
              <line
                x1="100"
                y1="92"
                x2="820"
                y2="92"
                stroke="#b0d503"
                strokeWidth="4"
                strokeLinecap="round"
                className="aud-flow-dash"
              />

              {/* Traveling data pulse orbs (paused under reduced-motion or Pause) */}
              {!reducedMotion && isPlaying && (
                <>
                  <circle r="6.5" fill="#b0d503" stroke="#011958" strokeWidth="1.5" filter="url(#audPulseGlow)">
                    <animateMotion dur="3.6s" repeatCount="indefinite" path="M100,92 L820,92" />
                  </circle>
                  <circle r="4.5" fill="#011958" stroke="#b0d503" strokeWidth="1.5">
                    <animateMotion dur="3.6s" begin="1.8s" repeatCount="indefinite" path="M100,92 L820,92" />
                  </circle>
                </>
              )}

              {/* Subtle connector arc above active step */}
              {activeIndex > 0 && (
                <path
                  d={`M${stages[activeIndex - 1].cx} 54 Q${(stages[activeIndex - 1].cx + activeStage.cx) / 2} 18 ${activeStage.cx} 54`}
                  fill="none"
                  stroke="#315b91"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  strokeOpacity="0.65"
                />
              )}

              {/* Nodes */}
              {stages.map((stage, i) => {
                const isActive = i === activeIndex;
                const isPassed = i < activeIndex;
                return (
                  <g
                    key={stage.id}
                    transform={`translate(${stage.cx}, 92)`}
                    className="cursor-pointer"
                    onMouseEnter={() => selectStage(i, true)}
                    onClick={() => selectStage(i, true)}
                  >
                    {isActive && (
                      <circle
                        r="38"
                        fill="none"
                        stroke="#b0d503"
                        strokeWidth="2.5"
                        className="aud-pulse-ring"
                      />
                    )}
                    <circle
                      r={isActive ? 35 : 30}
                      fill={isActive ? "#b0d503" : isPassed ? "#eaf1f8" : "#ffffff"}
                      stroke={isActive ? "#011958" : isPassed ? "#315b91" : "#011958"}
                      strokeOpacity={isActive ? 1 : 0.45}
                      strokeWidth={isActive ? 3.5 : 2.2}
                      style={{ transition: "all 280ms cubic-bezier(0.22, 1, 0.36, 1)" }}
                    />
                    <circle
                      r={isActive ? 25 : 22}
                      fill="#ffffff"
                      stroke="none"
                    />
                    <StageIcon id={stage.id} active={isActive} />

                    {/* Step badge */}
                    <g transform="translate(0, -48)">
                      <rect
                        x="-16"
                        y="-10"
                        width="32"
                        height="18"
                        rx="9"
                        fill={isActive ? "#011958" : "#eaf1f8"}
                      />
                      <text
                        textAnchor="middle"
                        y="3"
                        fill={isActive ? "#b0d503" : "#315b91"}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-heading)"
                      >
                        {stage.step}
                      </text>
                    </g>

                    {/* Labels */}
                    <text
                      y="62"
                      textAnchor="middle"
                      fill="#011958"
                      fontSize={isActive ? "16" : "14.5"}
                      fontWeight={isActive ? "800" : "700"}
                      fontFamily="var(--font-heading)"
                    >
                      {stage.label}
                    </text>
                    <text
                      y="82"
                      textAnchor="middle"
                      fill={isActive ? "#315b91" : "#303846"}
                      fontSize="12"
                      fontFamily="var(--font-body)"
                    >
                      {stage.shortSub}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Accessible interactive tab buttons (primary control on mobile, synced with SVG on desktop) */}
            <div
              role="tablist"
              aria-label="Choose a stage in the AUD Machine learning flow"
              onKeyDown={handleKeyDown}
              className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:mt-5 md:grid-cols-5"
            >
              {stages.map((stage, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={stage.id}
                    id={`flow-tab-${stage.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`flow-panel-${stage.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onMouseEnter={() => selectStage(i, true)}
                    onClick={() => selectStage(i, true)}
                    className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                      isActive
                        ? "border-navy bg-navy text-white shadow-sm"
                        : "border-navy/12 bg-ivory/70 text-navy hover:border-navy/35 hover:bg-haze/70"
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-heading text-[11px] font-bold ${
                        isActive
                          ? "bg-lime text-navy"
                          : "bg-white text-steel ring-1 ring-navy/15"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-heading text-xs font-bold sm:text-sm">
                        {stage.label}
                      </span>
                      <span
                        className={`block truncate text-[11px] ${
                          isActive ? "text-white/75" : "text-ink/70"
                        }`}
                      >
                        {stage.shortSub}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact interactive detail drawer */}
          <div
            id={`flow-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`flow-tab-${activeStage.id}`}
            aria-live="polite"
            className="stage-fade-in grid gap-6 border-t border-navy/10 bg-ivory/80 p-6 sm:p-8 lg:grid-cols-12 lg:items-start"
            key={activeStage.id}
          >
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-lime">
                  Stage {activeStage.step}
                </span>
                <span className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                  {activeStage.label} · {activeStage.shortSub}
                </span>
              </div>
              <h3 className="mt-2.5 text-xl sm:text-2xl">{activeStage.headline}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">
                {activeStage.summary}
              </p>

              <div className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-navy/12 bg-white px-4 py-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-lime ring-2 ring-navy/25"
                />
                <span className="text-xs sm:text-sm">
                  <strong className="font-heading text-navy">Student artifact:</strong>{" "}
                  <span className="text-ink/85">{activeStage.artifact}</span>
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-navy/12 bg-white p-5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                  Session deliverables
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink/90">
                  {activeStage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-navy/12 bg-white p-5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                  Tools &amp; lab resources
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeStage.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-navy/12 bg-haze/75 px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

