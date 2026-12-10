import { useMemo, useState } from "react";
import { IdeaDialog } from "@/features/ideas";
import { ProjectCard } from "@/features/projects";
import { Button, SectionHeading, container } from "@/components/ui";
import { cx } from "@/lib/cx";
import { ArrowRight } from "@/components/Icons";
import { FILTERS, PROFILE, PROJECTS } from "@/content";

export default function Projects() {
  const [tag, setTag] = useState<string | null>(null);
  const [ideaOpen, setIdeaOpen] = useState(false);
  const filters = useMemo(
    () => FILTERS.filter((f) => PROJECTS.some((p) => p.tags.includes(f))),
    [],
  );
  // Projects keep their curated order; filtering only hides the ones that don't match.
  const shown = tag ? PROJECTS.filter((p) => p.tags.includes(tag)) : PROJECTS;

  return (
    <div className={`${container} pt-36`}>
      <SectionHeading
        as="h1"
        index="03"
        label="Projects"
        title={
          <>
            Software, presented like <span className="text-cyan">software</span>.
          </>
        }
        lead="Public repositories from my GitHub. Previews are conceptual illustrations, not screenshots — every description comes from the repository itself."
      />

      <button
        type="button"
        onClick={() => setIdeaOpen(true)}
        aria-haspopup="dialog"
        className="group mt-12 flex w-full flex-col items-center justify-between gap-4 rounded-card border border-dashed border-white/20 p-6 text-center transition hover:border-cyan/60 hover:bg-cyan/4 sm:flex-row sm:px-8 sm:text-left"
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 font-display text-xl text-cyan transition group-hover:scale-110 group-hover:shadow-[0_0_24px_-4px_rgb(101_231_255/.8)]">
            +
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-display text-lg">Next experiment</span>
            <span className="text-sm text-mist">
              Got an idea for what I should build? Suggest it here.
            </span>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs text-cyan">Suggest an idea →</span>
      </button>

      <section className="mt-16" aria-labelledby="all-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="all-title" className="font-display text-2xl font-medium tracking-tight">
            All projects <span className="ml-2 font-mono text-sm text-dim">{shown.length}</span>
          </h2>
        </div>
        <div
          role="group"
          aria-label="Filter by technology"
          className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0"
        >
          {/* `null` is the "All" chip. */}
          {[null, ...filters].map((f) => {
            const on = f === tag;
            return (
              <button
                key={f ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setTag(f)}
                className={cx(
                  "min-h-10 shrink-0 rounded-full border px-4 font-mono text-xs transition",
                  on
                    ? "border-cyan bg-cyan text-obsidian shadow-[0_0_24px_-6px_rgb(101_231_255/.8)]"
                    : "border-white/12 bg-white/3 text-mist hover:border-cyan/50 hover:text-ice",
                )}
              >
                {f ?? "All"}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        {shown.length === 0 && <p className="mt-8 text-mist">No projects match this filter yet.</p>}

        <div className="mt-12 flex justify-center">
          <Button
            href={PROFILE.github}
            external
            variant="secondary"
            icon={<ArrowRight width={16} height={16} />}
          >
            Browse all repositories
          </Button>
        </div>
      </section>
      <IdeaDialog open={ideaOpen} onClose={() => setIdeaOpen(false)} />
    </div>
  );
}
