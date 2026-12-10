import { BoltIcon } from "@/components/Icons";
import { usePageTransition } from "@/features/transition";
import { cx } from "@/lib/cx";

/** Compact header switch: a bolt that glows when effects are on and is struck through when off. */
export default function EffectsToggle() {
  const { effects, setEffects } = usePageTransition();
  const label = `Lightning effects: ${effects ? "on" : "off"}`;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={effects}
      aria-label="Lightning effects"
      title={`${label} — click to turn ${effects ? "off" : "on"}`}
      onClick={() => setEffects(!effects)}
      className={cx(
        "group relative grid size-10 place-items-center rounded-full border transition duration-200",
        effects
          ? "border-cyan/40 bg-cyan/10 text-cyan shadow-[0_0_18px_-4px_rgb(101_231_255/.7)] hover:bg-cyan/20"
          : "border-white/10 bg-white/[0.03] text-dim hover:border-white/25 hover:text-mist",
      )}
    >
      <BoltIcon
        className={cx(
          "size-[18px] transition",
          effects && "drop-shadow-[0_0_6px_rgb(101_231_255/.9)]",
        )}
      />
      {!effects && (
        <>
          <svg aria-hidden viewBox="0 0 24 24" className="absolute size-6 text-obsidian">
            <path d="M5 4 19 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <svg aria-hidden viewBox="0 0 24 24" className="absolute size-6 text-mist">
            <path d="M5 4 19 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute top-full right-0 mt-2 hidden rounded-chip border border-white/10 bg-ink px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-mist opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
      >
        Lightning {effects ? "on" : "off"}
      </span>
    </button>
  );
}
