import { GithubIcon } from "@/components/Icons";
import { NAV, PROFILE } from "@/content";
import { cx } from "@/lib/cx";

/** Full-screen navigation sheet for screens below the `lg` breakpoint. */
export default function MobileMenu({
  activeIndex,
  onNavigate,
}: {
  activeIndex: number;
  onNavigate: () => void;
}) {
  return (
    <div
      id="mobile-menu"
      className="menu-in fixed inset-0 -z-10 overflow-y-auto bg-obsidian/97 px-5 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
    >
      <ul className="mx-auto flex max-w-md flex-col">
        {NAV.map((item, i) => {
          const active = i === activeIndex;
          return (
            <li key={item.path} className="border-b border-white/8">
              <a
                href={`#${item.path}`}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "flex min-h-16 items-center justify-between font-display text-2xl font-medium tracking-tight transition-colors",
                  active ? "text-cyan" : "text-ice hover:text-cyan",
                )}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mx-auto mt-8 flex max-w-md items-center justify-between">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/12 px-5 text-sm font-semibold text-ice"
        >
          <GithubIcon /> @{PROFILE.handle}
        </a>
        <span className="font-mono text-[11px] tracking-widest text-dim uppercase">
          {PROFILE.location}
        </span>
      </div>
    </div>
  );
}
