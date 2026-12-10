import type { ReactNode } from "react";

/** Round icon link. `label` is the accessible name. */
export default function SocialLink({
  href,
  label,
  children,
  external = true,
}: {
  href: string;
  label: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-mist transition hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_0_24px_-8px_rgb(101_231_255/.8)]"
    >
      {children}
    </a>
  );
}
