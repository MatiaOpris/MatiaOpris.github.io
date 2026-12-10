import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

const dot = {
  cyan: "bg-cyan",
  violet: "bg-violet-soft",
  volt: "bg-volt",
  ice: "bg-ice",
};

export default function TechBadge({
  children,
  accent = "cyan",
}: {
  children: ReactNode;
  accent?: keyof typeof dot;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-chip border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] leading-none text-mist">
      <span aria-hidden className={cx("size-1.5 rounded-full", dot[accent])} />
      {children}
    </span>
  );
}
