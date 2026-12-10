import { ArrowLeft, ArrowRight, ArrowUpRight, GithubIcon } from "@/components/Icons";
import { ProjectVisual } from "@/features/projects";
import { Button, TechBadge, container } from "@/components/ui";
import { PROJECTS } from "@/content";

export default function ProjectDetail({ slug }: { slug: string }) {
  // An unknown slug falls through to the "not found" state below.
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i];

  if (!p) {
    return (
      <div className={`${container} pt-40 pb-20`}>
        <h1 className="font-display text-3xl">Project not found</h1>
        <p className="mt-4 text-mist">That project doesn&apos;t exist (yet).</p>
        <div className="mt-8">
          <Button href="#/projects" variant="secondary" icon={<ArrowLeft width={16} height={16} />}>
            Back to projects
          </Button>
        </div>
      </div>
    );
  }
  // Previous/next wrap around, so the last project links back to the first.
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <article className={`${container} pt-32`}>
      <a
        href="#/projects"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-xs tracking-wide text-mist transition hover:text-cyan"
      >
        <ArrowLeft width={16} height={16} /> All projects
      </a>

      <header className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
            {p.category} <span className="text-dim">· {p.kind}</span>
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-none font-medium tracking-[-0.03em] wrap-break-word">
            {p.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mist text-pretty">{p.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={p.github} external icon={<GithubIcon width={18} height={18} />}>
              View on GitHub
            </Button>
            {p.demo ? (
              <Button
                href={p.demo}
                external
                variant="secondary"
                icon={<ArrowUpRight width={16} height={16} />}
              >
                Live demo
              </Button>
            ) : (
              <span className="inline-flex min-h-12 items-center rounded-full border border-dashed border-white/15 px-5 font-mono text-xs text-dim">
                No live demo yet
              </span>
            )}
          </div>
        </div>
        <ProjectVisual
          kind={p.visual}
          className="aspect-16/10 rounded-panel border border-white/10 lg:col-span-5"
        />
      </header>

      <div className="mt-16 grid gap-6 lg:grid-cols-12">
        <section
          className="rounded-card border border-white/10 bg-panel p-7 shadow-card lg:col-span-7"
          aria-labelledby="d-overview"
        >
          <h2 id="d-overview" className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
            From the repository
          </h2>
          <ul className="mt-6 space-y-4">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-4 text-mist">
                <span
                  aria-hidden
                  className="mt-3 h-px w-5 shrink-0 bg-linear-to-r from-cyan to-violet"
                />
                {h}
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6 lg:col-span-5">
          <section
            className="rounded-card border border-white/10 bg-panel p-7"
            aria-labelledby="d-stack"
          >
            <h2 id="d-stack" className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
              Technologies
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t}>
                  <TechBadge>{t}</TechBadge>
                </li>
              ))}
            </ul>
          </section>
          <section
            className="rounded-card border border-white/10 bg-panel p-7"
            aria-labelledby="d-facts"
          >
            <h2 id="d-facts" className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
              Facts
            </h2>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 font-mono text-sm">
              <dt className="text-dim">Category</dt>
              <dd>{p.category}</dd>
              <dt className="text-dim">Type</dt>
              <dd>{p.kind}</dd>
              <dt className="text-dim">Main language</dt>
              <dd>{p.language}</dd>
              <dt className="text-dim">Repository</dt>
              <dd className="break-all">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-cyan underline-offset-4 hover:underline"
                >
                  {p.github.replace("https://github.com/", "")}
                </a>
              </dd>
            </dl>
          </section>
        </div>
      </div>

      <nav aria-label="More projects" className="mt-16 grid gap-4 sm:grid-cols-2">
        {[
          { to: prev, label: "Previous", dir: "left" as const },
          { to: next, label: "Next", dir: "right" as const },
        ].map(({ to, label, dir }) => (
          <a
            key={label}
            href={`#/projects/${to.slug}`}
            className={`group flex items-center gap-4 rounded-card border border-white/10 bg-panel p-6 transition hover:border-cyan/40 ${dir === "right" ? "sm:flex-row-reverse sm:text-right" : ""}`}
          >
            {dir === "left" ? (
              <ArrowLeft className="shrink-0 text-cyan transition group-hover:-translate-x-1" />
            ) : (
              <ArrowRight className="shrink-0 text-cyan transition group-hover:translate-x-1" />
            )}
            <span>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-dim uppercase">
                {label}
              </span>
              <span className="block font-display text-lg">{to.name}</span>
            </span>
          </a>
        ))}
      </nav>
    </article>
  );
}
