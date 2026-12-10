import type { VisualKind } from "@/content";

/**
 * Conceptual placeholder artwork for each project.
 * These are illustrations — not screenshots — and are labelled as such in the UI.
 */
const C = "#65E7FF";
const V = "#7968FF";
const G = "#B8FF65";

// One hand-drawn SVG scene per project kind, drawn on a 400×260 canvas.
function Scene({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "medconnect":
      return (
        <g>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}${c}`}
                x={36 + c * 52}
                y={40 + r * 34}
                width="44"
                height="26"
                rx="6"
                fill="rgb(255 255 255 / .04)"
                stroke="rgb(255 255 255 / .09)"
              />
            )),
          )}
          <rect
            x="88"
            y="74"
            width="96"
            height="26"
            rx="6"
            fill="rgb(101 231 255 / .18)"
            stroke={C}
          />
          <rect
            x="192"
            y="108"
            width="44"
            height="26"
            rx="6"
            fill="rgb(121 104 255 / .22)"
            stroke={V}
          />
          <path
            d="M20 196 H92 L108 168 L128 224 L148 150 L166 204 L180 196 H300 L318 180 L336 204 L350 196 H380"
            fill="none"
            stroke={C}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="148" cy="150" r="4" fill={G} />
        </g>
      );
    case "connect4":
      return (
        <g>
          <rect
            x="82"
            y="28"
            width="236"
            height="204"
            rx="18"
            fill="rgb(255 255 255 / .03)"
            stroke="rgb(255 255 255 / .1)"
          />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 7 }).map((__, c) => {
              const win = [
                [5, 1],
                [4, 2],
                [3, 3],
                [2, 4],
              ].some(([rr, cc]) => rr === r && cc === c);
              const a = (r * 7 + c * 3) % 5;
              const fill = win
                ? C
                : a === 0
                  ? V
                  : a === 1
                    ? "rgb(101 231 255 / .28)"
                    : "rgb(255 255 255 / .05)";
              return (
                <circle
                  key={`${r}${c}`}
                  cx={110 + c * 30}
                  cy={52 + r * 31}
                  r="11"
                  fill={fill}
                  stroke={win ? "#fff" : "none"}
                  strokeWidth="1.5"
                />
              );
            }),
          )}
          <path d="M140 207 L230 114" stroke={C} strokeWidth="2" strokeDasharray="4 5" />
        </g>
      );
    case "games":
      return (
        <g>
          {Array.from({ length: 7 }).map((_, i) => {
            const x = 30 + (i % 4) * 88;
            const y = 36 + Math.floor(i / 4) * 100;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width="76"
                  height="88"
                  rx="12"
                  fill="rgb(255 255 255 / .04)"
                  stroke={i === 3 ? C : "rgb(255 255 255 / .1)"}
                />
                <rect
                  x={x + 14}
                  y={y + 14}
                  width="48"
                  height="36"
                  rx="6"
                  fill={i % 2 ? "rgb(121 104 255 / .3)" : "rgb(101 231 255 / .2)"}
                />
                <rect
                  x={x + 14}
                  y={y + 60}
                  width="30"
                  height="5"
                  rx="2.5"
                  fill="rgb(255 255 255 / .35)"
                />
                <rect
                  x={x + 14}
                  y={y + 70}
                  width="46"
                  height="4"
                  rx="2"
                  fill="rgb(255 255 255 / .15)"
                />
              </g>
            );
          })}
          <g transform="translate(300 142)">
            <rect
              width="76"
              height="88"
              rx="12"
              fill="none"
              stroke="rgb(255 255 255 / .18)"
              strokeDasharray="4 5"
            />
            <path d="M38 30v28M24 44h28" stroke={C} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      );
    case "events":
      return (
        <g>
          <rect
            x="40"
            y="30"
            width="320"
            height="200"
            rx="14"
            fill="rgb(255 255 255 / .03)"
            stroke="rgb(255 255 255 / .1)"
          />
          <path d="M40 66h320" stroke="rgb(255 255 255 / .1)" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={70 + i * 44} cy="48" r="3.5" fill="rgb(255 255 255 / .3)" />
          ))}
          <rect
            x="62"
            y="86"
            width="120"
            height="30"
            rx="8"
            fill="rgb(101 231 255 / .2)"
            stroke={C}
          />
          <rect
            x="150"
            y="128"
            width="150"
            height="30"
            rx="8"
            fill="rgb(121 104 255 / .25)"
            stroke={V}
          />
          <rect
            x="86"
            y="170"
            width="90"
            height="30"
            rx="8"
            fill="rgb(184 255 101 / .14)"
            stroke={G}
          />
          <path
            d="M300 205c20 0 28-18 12-26"
            fill="none"
            stroke="rgb(255 255 255 / .5)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="m316 168-4 12 12-3"
            fill="none"
            stroke="rgb(255 255 255 / .5)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case "movies":
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${34 + i * 86} ${i % 2 ? 56 : 34})`}>
              <rect
                width="72"
                height="108"
                rx="10"
                fill={i === 1 ? "rgb(121 104 255 / .28)" : "rgb(255 255 255 / .05)"}
                stroke={i === 1 ? V : "rgb(255 255 255 / .12)"}
              />
              <path d="M16 70 36 44l12 14 8-10 8 22Z" fill="rgb(255 255 255 / .12)" />
              <rect x="10" y="84" width="40" height="5" rx="2.5" fill="rgb(255 255 255 / .35)" />
              <rect x="10" y="94" width="26" height="4" rx="2" fill="rgb(255 255 255 / .15)" />
            </g>
          ))}
          <rect
            x="34"
            y="192"
            width="332"
            height="30"
            rx="15"
            fill="rgb(255 255 255 / .04)"
            stroke="rgb(255 255 255 / .12)"
          />
          <circle cx="54" cy="207" r="6" fill="none" stroke={C} strokeWidth="2" />
          <path d="m59 212 6 6" stroke={C} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "toybox":
      return (
        <g>
          <rect
            x="30"
            y="30"
            width="340"
            height="200"
            rx="14"
            fill="rgb(255 255 255 / .03)"
            stroke="rgb(255 255 255 / .1)"
          />
          {[
            [48, 56, 70, C],
            [66, 78, 120, "rgb(255 255 255 / .35)"],
            [66, 100, 90, V],
            [66, 122, 150, "rgb(255 255 255 / .35)"],
            [48, 144, 60, C],
            [66, 166, 110, "rgb(255 255 255 / .35)"],
          ].map(([x, y, w, c], i) => (
            <rect
              key={i}
              x={x as number}
              y={y as number}
              width={w as number}
              height="7"
              rx="3.5"
              fill={c as string}
              opacity={i === 3 ? 1 : 0.8}
            />
          ))}
          <rect
            x="40"
            y="114"
            width="320"
            height="22"
            rx="6"
            fill="rgb(101 231 255 / .1)"
            stroke="rgb(101 231 255 / .4)"
          />
          <path d="m318 190 18-12v24Z" fill={G} />
          <rect
            x="262"
            y="180"
            width="40"
            height="22"
            rx="6"
            fill="none"
            stroke="rgb(255 255 255 / .25)"
          />
        </g>
      );
    case "interp":
      return (
        <g fill="none" strokeWidth="2">
          <path
            d="M200 58 120 112M200 58l80 54M120 112 82 170M120 112l38 58M280 112l-38 58M280 112l38 58"
            stroke="rgb(255 255 255 / .22)"
          />
          {[
            [200, 58, C],
            [120, 112, V],
            [280, 112, V],
            [82, 170, "rgb(255 255 255 / .4)"],
            [158, 170, "rgb(255 255 255 / .4)"],
            [242, 170, G],
            [318, 170, "rgb(255 255 255 / .4)"],
          ].map(([x, y, c], i) => (
            <circle
              key={i}
              cx={x as number}
              cy={y as number}
              r="15"
              fill="#101218"
              stroke={c as string}
            />
          ))}
          <rect
            x="60"
            y="206"
            width="280"
            height="14"
            rx="7"
            fill="rgb(255 255 255 / .05)"
            stroke="rgb(255 255 255 / .12)"
          />
          <rect x="60" y="206" width="170" height="14" rx="7" fill="rgb(101 231 255 / .25)" />
        </g>
      );
  }
}

export default function ProjectVisual({
  kind,
  className = "",
}: {
  kind: VisualKind;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-graphite/80 to-ink ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_20%,rgb(121_104_255/.28),transparent_70%),radial-gradient(50%_60%_at_10%_90%,rgb(101_231_255/.18),transparent_70%)]"
      />
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="relative h-full w-full"
        role="img"
        aria-label="Conceptual illustration of the project"
      >
        <Scene kind={kind} />
      </svg>
      <span className="absolute bottom-3 left-3 rounded-chip border border-white/10 bg-ink/70 px-2 py-1 font-mono text-[10px] tracking-widest text-dim uppercase backdrop-blur">
        Concept preview
      </span>
    </div>
  );
}
