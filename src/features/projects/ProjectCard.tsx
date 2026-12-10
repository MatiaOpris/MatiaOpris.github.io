import type { PointerEvent } from "react";
import { ArrowUpRight, GithubIcon } from "@/components/Icons";
import { TechBadge } from "@/components/ui";
import type { Project } from "@/content";
import ProjectVisual from "./ProjectVisual";

const MAX_TAGS = 4;

/** Feeds the cursor-follow spotlight (see `.spotlight` in index.css). */
const trackPointer = (e: PointerEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

/** A project presented as a product: preview, category, description, stack and links. */
export default function ProjectCard({ project: p }: { project: Project }) {
  const extraTags = p.tags.length - MAX_TAGS;

  return (
    <article
      onPointerMove={trackPointer}
      className="spotlight group relative flex flex-col overflow-hidden rounded-card border border-white/10 bg-panel shadow-card transition duration-300 hover:-translate-y-1 hover:border-cyan/40"
    >
      <ProjectVisual kind={p.visual} className="aspect-[16/10]" />

      <div className="relative flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-[0.14em] text-cyan uppercase">{p.category}</p>

        <h3 className="mt-3 font-display text-xl font-medium tracking-tight">
          {/* Stretched link: the whole card opens the detail page. */}
          <a
            href={`#/projects/${p.slug}`}
            className="outline-offset-4 after:absolute after:inset-0 after:content-['']"
          >
            {p.name}
          </a>
          <ArrowUpRight className="ml-2 inline size-5 -translate-x-1 text-cyan opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
        </h3>

        <p className="mt-3 line-clamp-3 text-sm text-mist">{p.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tags.slice(0, MAX_TAGS).map((tag) => (
            <li key={tag}>
              <TechBadge>{tag}</TechBadge>
            </li>
          ))}
          {extraTags > 0 && (
            <li>
              <TechBadge accent="ice">+{extraTags}</TechBadge>
            </li>
          )}
        </ul>

        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-ice transition hover:text-cyan"
          >
            <GithubIcon width={18} height={18} /> GitHub
          </a>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-volt transition hover:text-ice"
            >
              Live demo <ArrowUpRight width={16} height={16} />
            </a>
          )}
          <span className="ml-auto font-mono text-[11px] text-dim">{p.kind}</span>
        </div>
      </div>
    </article>
  );
}
