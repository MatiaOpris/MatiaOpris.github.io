import { Logo, SectionHeading, TechBadge, container } from "@/components/ui";
import { BoltIcon } from "@/components/Icons";
import { EXPLORING, INTERESTS, PHILOSOPHY, PROFILE } from "@/content";

export default function About() {
  return (
    <div className={`${container} pt-36`}>
      <SectionHeading
        as="h1"
        index="02"
        label="About"
        title={
          <>
            A student of curiosity, with a <span className="text-cyan">habit of building</span>.
          </>
        }
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-display text-xl leading-relaxed font-normal tracking-tight text-ice md:text-2xl md:leading-relaxed">
            I&apos;m Matia — a computer science student and software developer based in{" "}
            {PROFILE.location}.
          </p>
          <div className="mt-8 space-y-5 text-lg text-mist">
            <p>
              I like to know how things work, and then make something with that knowledge. That
              usually means a web app, a desktop tool or a small system, and it usually starts with
              a question I can&apos;t stop thinking about.
            </p>
            <p>
              My GitHub is the honest record of that: a medical platform, a secure desktop game with
              an AI engine, a gaming hub, a movie catalog, and a few experiments with interpreters.
            </p>
          </div>

          <h2 className="mt-16 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
            Development philosophy
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {PHILOSOPHY.map((p) => (
              <li
                key={p.n}
                className="rounded-card border border-white/10 bg-panel p-5 shadow-card"
              >
                <span className="font-mono text-xs text-dim">{p.n}</span>
                <p className="mt-3 font-display text-lg font-medium">{p.title}</p>
                <p className="mt-2 text-sm text-mist">{p.body}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-16 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
            Technical interests
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {INTERESTS.map((i) => (
              <li
                key={i}
                className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm text-ice"
              >
                {i}
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="relative overflow-hidden rounded-panel border border-white/10 bg-gradient-to-br from-graphite to-ink p-8 shadow-card">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_0%,rgb(121_104_255/.35),transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(255_255_255/.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(circle_at_50%_40%,#000,transparent_75%)]"
            />
            <div className="relative flex aspect-[4/4.2] flex-col justify-between">
              <div className="flex items-start justify-between">
                <Logo size={52} />
                <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
                  Profile card
                </span>
              </div>
              <div className="relative grid flex-1 place-items-center">
                <BoltIcon className="size-40 text-cyan drop-shadow-[0_0_30px_rgb(101_231_255/.7)]" />
                <span className="absolute font-display text-[7.5rem] font-semibold tracking-tighter text-ice/[0.06]">
                  MO
                </span>
              </div>
              <div>
                <p className="font-display text-xl font-medium">{PROFILE.name}</p>
                <p className="mt-1 font-mono text-xs text-mist">
                  @{PROFILE.handle} · {PROFILE.location}
                </p>
                <p className="mt-1 font-mono text-xs text-dim">
                  On GitHub since {PROFILE.githubSince}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-card border border-white/10 bg-panel p-6">
            <h2 className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">Education</h2>
            <p className="mt-3 font-display text-lg font-medium">Computer Science</p>
            <p className="mt-1 text-sm text-mist">
              Currently studying — the theory behind the things I like to build.
            </p>
          </div>

          <div className="rounded-card border border-white/10 bg-panel p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-cyan uppercase">
              <span aria-hidden className="size-2 rounded-full bg-volt shadow-[0_0_10px_#B8FF65]" />
              Currently exploring
            </h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORING.map((e) => (
                <li key={e} className="flex items-start gap-3 text-sm text-mist">
                  <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-cyan" />
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <TechBadge>TypeScript</TechBadge>
              <TechBadge accent="violet">Python</TechBadge>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
