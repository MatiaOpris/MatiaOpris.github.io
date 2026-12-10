import { ArrowUpRight, GithubIcon, LinkedinIcon } from "@/components/Icons";
import { container } from "@/components/ui";
import { PROFILE } from "@/content";

export default function Contact() {
  // Email is intentionally not listed here; it only appears inside the idea dialog.
  const links = [
    {
      label: "GitHub",
      value: `@${PROFILE.handle}`,
      href: PROFILE.github,
      icon: <GithubIcon width={26} height={26} />,
      external: true,
    },
    {
      label: "LinkedIn",
      value: "Matia Opriș",
      href: PROFILE.linkedin,
      icon: <LinkedinIcon width={26} height={26} />,
      external: true,
    },
  ];

  return (
    <div className={`${container} flex min-h-[100svh] flex-col justify-center pt-32 pb-8`}>
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
        <span className="text-dim">06</span>
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
        Contact
      </p>
      <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,6.4vw,5.2rem)] leading-[1.04] font-medium tracking-[-0.03em] text-balance">
        Have something{" "}
        <span className="bg-gradient-to-r from-cyan via-white to-violet-soft bg-clip-text text-transparent">
          interesting
        </span>{" "}
        in mind?
      </h1>
      <p className="mt-8 max-w-xl text-lg text-mist text-pretty">
        A project idea, a collaboration, a question about something I built — I&apos;d like to hear
        about it. Reach out on GitHub or LinkedIn.
      </p>
      <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-mist">
        <span aria-hidden className="size-2 rounded-full bg-volt shadow-[0_0_10px_#B8FF65]" /> Open
        to collaboration
      </p>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative flex h-full min-h-44 flex-col justify-between overflow-hidden rounded-card border border-white/10 bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_20px_60px_-30px_rgb(101_231_255/.6)]"
            >
              <div className="flex items-start justify-between text-mist transition group-hover:text-cyan">
                {l.icon}
                <ArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-dim uppercase">
                  {l.label}
                </p>
                <p className="mt-1 font-display text-lg font-medium">{l.value}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
