import type { JourneyItem } from "@/content";
import { cx } from "@/lib/cx";

// Dot and label colours per entry kind. Dashed dots mark open slots.
const tone: Record<JourneyItem["kind"], { dot: string; text: string }> = {
  Personal: {
    dot: "border-volt bg-volt/30 shadow-[0_0_18px_rgb(184_255_101/.5)]",
    text: "text-volt",
  },
  Education: {
    dot: "border-cyan bg-cyan/30 shadow-[0_0_18px_rgb(101_231_255/.5)]",
    text: "text-cyan",
  },
  Projects: {
    dot: "border-violet-soft bg-violet/40 shadow-[0_0_18px_rgb(121_104_255/.55)]",
    text: "text-violet-soft",
  },
  Technical: {
    dot: "border-ice bg-ice/30 shadow-[0_0_18px_rgb(255_255_255/.35)]",
    text: "text-ice",
  },
  Professional: { dot: "border-dim bg-transparent border-dashed", text: "text-dim" },
  Next: { dot: "border-dim bg-transparent border-dashed", text: "text-dim" },
};

function TimelineItem({ item, last }: { item: JourneyItem; last?: boolean }) {
  const t = tone[item.kind];
  return (
    <li className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 md:grid-cols-[9rem_2.5rem_1fr] md:gap-x-6">
      <div className="hidden pt-1.5 text-right font-mono text-xs tracking-wide text-dim md:block">
        {item.when}
      </div>
      <div className="relative flex justify-center">
        <span
          aria-hidden
          className={cx("relative z-10 mt-2 size-4 rounded-full border-2", t.dot)}
        />
      </div>
      <div className={cx("pb-12", last && "pb-0")}>
        <div
          className={cx(
            "rounded-card border p-6 transition duration-300",
            item.ghost
              ? "border-dashed border-white/15 bg-transparent"
              : "border-white/10 bg-panel shadow-card hover:border-cyan/35",
          )}
        >
          <p className="flex flex-wrap items-center gap-x-3 font-mono text-[11px] tracking-[0.16em] uppercase">
            <span className={t.text}>{item.kind}</span>
            <span className="text-dim md:hidden">· {item.when}</span>
          </p>
          <h3
            className={cx(
              "mt-2 font-display text-lg font-medium tracking-tight",
              item.ghost && "text-mist",
            )}
          >
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-mist">{item.body}</p>
        </div>
      </div>
    </li>
  );
}

export default function Timeline({ items }: { items: JourneyItem[] }) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="absolute top-6 bottom-6 left-[1.125rem] w-px -translate-x-1/2 bg-white/10 md:left-[11.75rem]"
      />
      <span
        aria-hidden
        className="line-pulse absolute top-6 bottom-6 left-[1.125rem] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan to-transparent md:left-[11.75rem]"
      />
      {/* The pulse overlay above is one continuous line; the entries sit on top of it. */}
      <ol className="relative">
        {items.map((it, i) => (
          <TimelineItem key={it.title} item={it} last={i === items.length - 1} />
        ))}
      </ol>
    </div>
  );
}
