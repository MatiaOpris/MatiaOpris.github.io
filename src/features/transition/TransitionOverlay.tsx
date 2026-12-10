import { cx } from "@/lib/cx";
import type { Bolt } from "@/lib/bolt";
import { usePageTransition } from "./TransitionProvider";

/** Bolt strokes from widest glow to hottest core (SVG units on a 1000×600 canvas). */
const STROKES = [
  { width: 16, color: "rgb(101 231 255 / .45)" },
  { width: 6, color: "#65E7FF" },
  { width: 2.4, color: "#ffffff" },
];

function LightningLayers({ bolt }: { bolt: Bolt }) {
  const paths = [bolt.main, ...bolt.branches];
  return (
    <>
      {/* 1. The page darkens */}
      <div className="lt-dim absolute inset-0 bg-ink" style={{ opacity: 0 }} />

      {/* 2. A cyan bolt races across the screen */}
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="lt-glow absolute inset-0 h-full w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {STROKES.map((stroke, s) =>
          paths.map((d, p) => (
            <path
              key={`${s}-${p}`}
              d={d}
              pathLength={1}
              stroke={stroke.color}
              strokeWidth={p === 0 ? stroke.width : stroke.width * 0.6}
              className={cx("lt-bolt", p > 0 && "lt-bolt-b")}
              style={{ opacity: 0 }}
            />
          )),
        )}
      </svg>

      {/* 3. An energy burst expands from the centre */}
      <div className="lt-flash absolute inset-0" style={{ opacity: 0 }} />
      <div
        className="lt-burst-core lt-burst absolute top-1/2 left-1/2 rounded-full"
        style={{ width: "150vmax", aspectRatio: "1", translate: "-50% -50%", opacity: 0 }}
      />
      <div
        className="lt-ring absolute top-1/2 left-1/2 rounded-full"
        style={{ width: "82vmax", aspectRatio: "1", translate: "-50% -50%", opacity: 0 }}
      />
    </>
  );
}

/** Full-screen lightning overlay. Never captures pointer events, so navigation is never blocked. */
export default function TransitionOverlay() {
  const { bolt, runId } = usePageTransition();
  if (!bolt) return null;
  return (
    <div
      aria-hidden
      key={runId}
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      <LightningLayers bolt={bolt} />
    </div>
  );
}
