// Decorative circuit track, drawn from the brochure's visual language:
// a thick lime track, ring-and-dot nodes, and small chips.
export default function CircuitArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 480"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      {/* the lime circuit track */}
      <path
        d="M10 70 H330 A70 70 0 0 1 400 140 V300 A70 70 0 0 1 330 370 H150 A70 70 0 0 0 80 440 V480"
        stroke="#b0d503"
        strokeWidth="22"
      />

      {/* ring-and-dot nodes */}
      {[
        [40, 70],
        [400, 220],
        [80, 440],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="20" fill="#ffffff" stroke="#a9c6e8" strokeWidth="3" />
          <circle cx={cx} cy={cy} r="8" fill="#e85b50" />
        </g>
      ))}

      {/* a chip with coral pins */}
      <rect x="440" y="30" width="96" height="40" rx="3" fill="#ffffff" stroke="#011958" strokeWidth="3" />
      {[452, 472, 492, 512].map((x) => (
        <rect key={x} x={x} y="70" width="10" height="8" fill="#e85b50" />
      ))}

      {/* a second, smaller component */}
      <rect x="20" y="300" width="54" height="54" rx="3" fill="#ffffff" stroke="#011958" strokeWidth="3" />
      <rect x="40" y="320" width="14" height="14" fill="#e85b50" />

      {/* dotted coral squares */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x="520" y={150 + i * 16} width="8" height="8" fill="#e85b50" />
          <rect x="536" y={150 + i * 16} width="8" height="8" fill="#e85b50" />
        </g>
      ))}
    </svg>
  );
}
