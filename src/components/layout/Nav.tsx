import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CloseIcon, GithubIcon, MenuIcon } from "@/components/Icons";
import { Logo, SocialLink } from "@/components/ui";
import { NAV, PROFILE } from "@/content";
import { cx } from "@/lib/cx";
import { useRoute } from "@/lib/router";
import EffectsToggle from "./EffectsToggle";
import MobileMenu from "./MobileMenu";

type Indicator = { left: number; width: number };

/** Position of the sliding "active section" pill behind the desktop nav items. */
function useActiveIndicator(activeIndex: number) {
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState<Indicator | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const item = listRef.current?.querySelectorAll<HTMLAnchorElement>("a")[activeIndex];
      setIndicator(item ? { left: item.offsetLeft, width: item.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeIndex]);

  return { listRef, indicator };
}

/** Persistent top bar: monogram, section links with active indicator, effects switch, GitHub. */
export default function Nav() {
  const { path, query } = useRoute();
  const activeIndex = NAV.findIndex((item) => item.match(path));
  const { listRef, indicator } = useActiveIndicator(activeIndex);

  // `?menu=1` opens the mobile menu on load (handy for previews and screenshots).
  const [menuOpen, setMenuOpen] = useState(() => new URLSearchParams(query).has("menu"));

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setMenuOpen(false); // close the menu whenever the page changes
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-310 px-3 pt-3 md:px-8 md:pt-4">
        <nav
          aria-label="Primary"
          className="flex h-14 items-center justify-between rounded-full border border-white/10 bg-obsidian/75 pr-2 pl-2 shadow-[0_20px_50px_-30px_#000] backdrop-blur-xl"
        >
          <a
            href="#/"
            aria-label="Matia Opriș — home"
            className="flex items-center gap-3 rounded-xl"
          >
            <Logo size={40} />
            <span className="hidden font-display text-[13px] font-medium tracking-tight sm:block">
              Matia <span className="text-mist">Opriș</span>
            </span>
          </a>

          <ul ref={listRef} className="relative hidden items-center lg:flex">
            {indicator && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 my-auto h-10 rounded-full border border-cyan/25 bg-cyan/10 transition-[transform,width] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,width]"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: indicator.width,
                }}
              >
                <span className="absolute inset-x-5 -bottom-px h-px bg-linear-to-r from-transparent via-cyan to-transparent" />
              </span>
            )}
            {NAV.map((item, i) => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  aria-current={i === activeIndex ? "page" : undefined}
                  className={cx(
                    "relative flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-300 ease-out",
                    i === activeIndex ? "text-cyan" : "text-mist hover:text-ice",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <EffectsToggle />
            <span className="hidden lg:block">
              <SocialLink href={PROFILE.github} label="Matia Opriș on GitHub">
                <GithubIcon width={20} height={20} />
              </SocialLink>
            </span>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/4 text-ice transition hover:border-cyan/60 lg:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </div>

      {menuOpen && <MobileMenu activeIndex={activeIndex} onNavigate={() => setMenuOpen(false)} />}
    </header>
  );
}
