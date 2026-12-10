import { arc } from "@/lib/bolt";

// Jagged arcs radiating from the centre; each flickers on its own delay (see .core-arc).
const ARCS = [8, 62, 118, 171, 226, 284, 335].map((a, i) => ({
  d: arc(300, 300, a, 92, 238 + (i % 3) * 14, 40 + i * 7),
  delay: i * 0.5,
}));
// Language chips on the orbit ring (angles in degrees).
const NODES = [
  { label: "TS", a: -40 },
  { label: "PY", a: 38 },
  { label: "C++", a: 148 },
  { label: "JV", a: 214 },
];

/** Hero visual: a stylised plasma core — a bolt, orbit rings and jagged arcs. Pure SVG + CSS. */
export default function EnergyCore({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        // Shifts slightly with the pointer (--px/--py come from useParallax).
        transform: "translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 12px), 0)",
        transition: "transform 400ms cubic-bezier(.2,.7,.2,1)",
      }}
    >
      <svg
        viewBox="0 0 600 600"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="Abstract plasma core with a lightning bolt at its centre"
      >
        <defs>
          <radialGradient id="ec-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#65E7FF" stopOpacity=".32" />
            <stop offset="45%" stopColor="#7968FF" stopOpacity=".16" />
            <stop offset="100%" stopColor="#7968FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ec-bolt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#65E7FF" />
            <stop offset="100%" stopColor="#7968FF" />
          </linearGradient>
        </defs>

        <circle cx="300" cy="300" r="290" fill="url(#ec-glow)" />

        <circle cx="300" cy="300" r="262" fill="none" stroke="rgb(255 255 255 / .08)" />
        <g className="spin-cw">
          <circle
            cx="300"
            cy="300"
            r="214"
            fill="none"
            stroke="rgb(101 231 255 / .35)"
            strokeDasharray="2 12"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <g className="spin-ccw">
          <circle
            cx="300"
            cy="300"
            r="160"
            fill="none"
            stroke="rgb(167 158 255 / .5)"
            strokeDasharray="46 14 6 14"
            strokeWidth="1.5"
          />
        </g>
        <circle
          cx="300"
          cy="300"
          r="104"
          fill="rgb(16 18 24 / .7)"
          stroke="rgb(101 231 255 / .22)"
        />

        {ARCS.map((a, i) => (
          <path
            key={i}
            d={a.d}
            pathLength={1}
            fill="none"
            stroke="#65E7FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="core-arc"
            style={{ animationDelay: `${a.delay}s` }}
          />
        ))}

        <path
          className="core-bolt"
          d="M348 78 L222 322 L296 322 L254 524 L400 248 L318 248 Z"
          fill="url(#ec-bolt)"
          stroke="rgb(255 255 255 / .75)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {NODES.map((n) => {
          const x = 300 + Math.cos((n.a * Math.PI) / 180) * 214;
          const y = 300 + Math.sin((n.a * Math.PI) / 180) * 214;
          return (
            <g key={n.label} transform={`translate(${x} ${y})`}>
              <circle r="21" fill="#101218" stroke="rgb(101 231 255 / .6)" />
              <text
                textAnchor="middle"
                dy="4"
                fill="#F4F5F7"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
