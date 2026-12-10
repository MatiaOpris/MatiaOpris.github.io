import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  /** Section number shown before the label, e.g. "03". */
  index?: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Use "h1" for the main heading of a page. */
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({
  index,
  label,
  title,
  lead,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <header className={cx("max-w-3xl", className)}>
      <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
        {index && <span className="text-dim">{index}</span>}
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
        {label}
      </p>
      <Tag className="font-display text-[clamp(1.9rem,4.6vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance">
        {title}
      </Tag>
      {lead && <p className="mt-6 max-w-2xl text-lg text-mist text-pretty">{lead}</p>}
    </header>
  );
}
