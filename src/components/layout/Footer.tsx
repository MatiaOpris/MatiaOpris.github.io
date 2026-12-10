import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { Logo, SocialLink, container } from "@/components/ui";
import { NAV, PROFILE } from "@/content";
import { usePageTransition } from "@/features/transition";

// Shared style for the small column headings.
const heading = "mb-4 font-mono text-xs tracking-[0.18em] text-dim uppercase";

export default function Footer() {
  const { effects, setEffects } = usePageTransition();

  return (
    <footer className="mt-24 border-t border-white/8 bg-ink/60">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <a href="#/" className="inline-flex items-center gap-3" aria-label="Back to home">
            <Logo size={44} />
            <span className="font-display text-lg font-medium tracking-tight">{PROFILE.name}</span>
          </a>
          <p className="mt-5 max-w-sm text-sm text-mist">
            Learning what I&apos;m curious about. Building what I find interesting. Automating what
            can be improved.
          </p>
          <div className="mt-6 flex gap-3">
            <SocialLink href={PROFILE.github} label="GitHub">
              <GithubIcon />
            </SocialLink>
            <SocialLink href={PROFILE.linkedin} label="LinkedIn">
              <LinkedinIcon />
            </SocialLink>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className={heading}>Navigate</p>
          <ul className="grid gap-1">
            {NAV.map((item) => (
              <li key={item.path}>
                <a
                  href={`#${item.path}`}
                  className="inline-block py-1 text-sm text-mist transition hover:text-cyan"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>Site</p>
          <button
            type="button"
            role="switch"
            aria-checked={effects}
            onClick={() => setEffects(!effects)}
            className="group flex min-h-11 items-center gap-3 text-sm text-mist transition hover:text-ice"
          >
            <span
              aria-hidden
              className={`relative h-6 w-11 rounded-full border transition ${effects ? "border-cyan/60 bg-cyan/20" : "border-white/15 bg-white/5"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 size-4.5 rounded-full transition-transform ${effects ? "translate-x-5 bg-cyan" : "bg-dim"}`}
              />
            </span>
            Lightning effects {effects ? "on" : "off"}
          </button>
        </div>
      </div>

      <div className="border-t border-white/6">
        <div
          className={`${container} flex flex-col gap-2 py-5 font-mono text-[11px] tracking-wide text-dim`}
        >
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · All rights reserved ·{" "}
            <a
              href="#/copyright"
              className="text-mist underline-offset-4 transition hover:text-cyan hover:underline"
            >
              Copyright policy
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
