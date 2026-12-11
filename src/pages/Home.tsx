import portrait from "@/assets/portrait.png";
import { useParallax } from "@/lib/useParallax";
import { ArrowRight, ArrowUpRight, GithubIcon } from "@/components/Icons";
import { Button, SectionHeading, TechBadge, TextLink, container } from "@/components/ui";
import { PROFILE, PROJECTS } from "@/content";

export default function Home() {
  // Sets --px/--py on the hero; EnergyCore reads them for its parallax shift.
  const hero = useParallax<HTMLElement>();

  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <>
      <section
        ref={hero}
        className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-24 lg:pt-24"
      >
        <div className={`${container} relative grid items-center gap-8 lg:grid-cols-12`}>
          <div className="relative z-10 lg:col-span-8 xl:col-span-7">
            <p className="inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/3 py-2 pr-4 pl-3 font-mono text-[11px] tracking-[0.16em] text-mist uppercase">
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full bg-volt shadow-[0_0_12px_#B8FF65]"
              />
              <span>Software Developer / Computer Science Student</span>
            </p>

            {/* One block per sentence keeps the three lines separate at every width. */}
            <h1 className="mt-8 font-display text-[clamp(1.7rem,3.35vw,3.1rem)] leading-[1.12] font-medium tracking-tight text-balance">
              <span className="block">
                Learning what I&apos;m{" "}
                <span className="text-cyan [text-shadow:0_0_36px_rgb(101_231_255/.45)]">
                  curious
                </span>{" "}
                about.
              </span>
              <span className="mt-2 block text-ice/90">
                Building what I find{" "}
                <span className="text-violet-soft [text-shadow:0_0_36px_rgb(121_104_255/.6)]">
                  interesting
                </span>
                .
              </span>
              <span className="mt-2 block text-ice/80">
                Automating what can be{" "}
                <span className="text-volt [text-shadow:0_0_36px_rgb(184_255_101/.4)]">
                  improved
                </span>
                .
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg text-mist text-pretty">
              I&apos;m {PROFILE.name} — I build full-stack apps, desktop tools and small systems,
              and I like understanding them all the way down.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="#/projects" icon={<ArrowRight width={18} height={18} />}>
                Projects
              </Button>
              <Button href="#/about" variant="secondary">
                About me
              </Button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="ml-1 inline-flex min-h-12 items-center gap-2 px-3 font-mono text-sm text-mist transition hover:text-cyan"
              >
                <GithubIcon width={18} height={18} /> @{PROFILE.handle}
                <ArrowUpRight width={14} height={14} />
              </a>
            </div>
          </div>

          <div
            className="pointer-events-none relative mx-auto aspect-square w-[min(78vw,340px)] overflow-hidden rounded-full border border-cyan/10 bg-graphite/20 shadow-[0_0_40px_-14px_rgb(101_231_255/.16)] lg:col-span-4 lg:w-full lg:max-w-[420px] xl:col-span-5"
            style={{
              transform: "translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 12px), 0)",
              transition: "transform 400ms cubic-bezier(.2,.7,.2,1)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-4 rounded-full bg-radial from-cyan/16 via-violet/10 to-transparent blur-2xl"
            />
            <img
              src={portrait}
              alt={`${PROFILE.name} portrait`}
              className="relative z-10 h-full w-full translate-y-8 object-cover object-bottom drop-shadow-[0_12px_36px_rgb(101_231_255/.12)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 z-20 rounded-full shadow-[inset_0_0_28px_10px_rgb(9_10_15/.75)]"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-dim uppercase">Scroll</span>
          <span className="relative h-10 w-px bg-white/15">
            <span className="scroll-dot absolute -top-0.5 left-[-1.5px] size-1 rounded-full bg-cyan shadow-[0_0_8px_#65E7FF]" />
          </span>
        </div>
      </section>

      <section className={`${container} py-20`} aria-labelledby="home-featured">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="01"
            label="Selected work"
            title={<span id="home-featured">Things I&apos;ve built lately</span>}
          />
          <Button
            href="#/projects"
            variant="secondary"
            icon={<ArrowRight width={16} height={16} />}
          >
            All projects
          </Button>
        </div>
        <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <a
                href={`#/projects/${p.slug}`}
                className="group relative grid gap-x-8 gap-y-4 px-6 py-8 transition-colors hover:bg-cyan/4 focus-visible:bg-cyan/4 md:grid-cols-[3.5rem_1.1fr_1.6fr_auto] md:items-center md:px-8 md:py-7"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-4 left-0 w-0.5 origin-center scale-y-0 rounded-full bg-cyan shadow-[0_0_14px_#65E7FF] transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="font-mono text-xs tracking-widest text-dim">0{i + 1}</span>
                <span className="block">
                  <span className="block font-display text-2xl leading-tight font-medium tracking-tight transition-colors group-hover:text-cyan group-focus-visible:text-cyan">
                    {p.name}
                  </span>
                  <span className="mt-2 block font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
                    {p.category}
                  </span>
                </span>
                <span className="flex flex-wrap gap-2">
                  {p.tags.slice(0, 4).map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </span>
                <ArrowUpRight className="absolute top-8 right-6 size-5 text-mist transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan md:static md:size-6" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${container} py-12`}>
        <div className="relative overflow-hidden rounded-panel border border-white/10 bg-linear-to-br from-graphite/70 to-ink p-8 md:p-14">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 size-80 rounded-full bg-violet/25 blur-3xl"
          />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
                02 / Tech stack
              </p>
              <p className="mt-4 font-display text-2xl leading-snug font-medium tracking-tight md:text-3xl">
                TypeScript and Python at the core, with room for whatever the idea needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href="#/tech"
                variant="secondary"
                icon={<ArrowRight width={16} height={16} />}
              >
                Explore the stack
              </Button>
              <TextLink href="#/journey">See the journey</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
