import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  variant?: Variant;
  icon?: ReactNode;
  /** Opens in a new tab with safe `rel` attributes. Only meaningful with `href`. */
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "type">;

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-cyan text-obsidian shadow-[0_0_0_1px_rgb(101_231_255/.55),0_12px_40px_-12px_rgb(101_231_255/.7)] hover:shadow-[0_0_0_1px_rgb(255_255_255/.6),0_16px_54px_-10px_rgb(101_231_255/.9)]",
  secondary:
    "border border-white/15 bg-white/[0.04] text-ice hover:border-cyan/60 hover:bg-cyan/10 hover:shadow-[0_0_30px_-10px_rgb(101_231_255/.7)]",
  ghost: "text-mist hover:text-ice px-3",
};

/** Primary / secondary / ghost button. Renders an anchor when `href` is given, otherwise a button. */
export default function Button({
  variant = "primary",
  icon,
  external,
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const classes = cx(base, variants[variant], className);
  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/50 opacity-0 blur-md transition duration-500 group-hover:left-[130%] group-hover:opacity-100"
        />
      )}
      <span className="relative flex items-center gap-2">
        {children}
        {icon}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
