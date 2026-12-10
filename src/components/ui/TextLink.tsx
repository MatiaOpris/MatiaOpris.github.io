import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/Icons";

export default function TextLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-mist transition hover:text-cyan"
    >
      <span className="border-b border-white/20 pb-0.5 transition group-hover:border-cyan">
        {children}
      </span>
      {external && <ArrowUpRight width={14} height={14} />}
    </a>
  );
}
