import { SectionHeading, container } from "@/components/ui";
import { cx } from "@/lib/cx";
import { TECH } from "@/content";

// Tailwind classes per category accent (class names are written out in full so Tailwind can find them).
const accent = {
  cyan: {
    chip: "border-cyan/35 bg-cyan/10 text-cyan",
    hover: "hover:border-cyan/50",
    line: "from-cyan",
  },
  violet: {
    chip: "border-violet/45 bg-violet/15 text-violet-soft",
    hover: "hover:border-violet/60",
    line: "from-violet",
  },
  volt: {
    chip: "border-volt/35 bg-volt/10 text-volt",
    hover: "hover:border-volt/50",
    line: "from-volt",
  },
  ice: {
    chip: "border-white/25 bg-white/10 text-ice",
    hover: "hover:border-white/40",
    line: "from-white",
  },
};

export default function Tech() {
  return (
    <div className={`${container} pt-36`}>
      <SectionHeading
        as="h1"
        index="04"
        label="Tech stack"
        title={
          <>
            The tools behind <span className="text-cyan">the work</span>.
          </>
        }
        lead="Grouped by purpose, with the projects where each one shows up. No percentage bars — the repositories are the evidence."
      />

      <nav
        aria-label="Jump to category"
        className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
      >
        {TECH.map((c) => (
          <a
            key={c.id}
            href={`#/tech`}
            onClick={(e) => {
              // Scroll within the page instead of changing the hash route.
              e.preventDefault();
              document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="min-h-10 shrink-0 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-mist transition hover:border-cyan/50 hover:text-ice"
          >
            {c.title}
          </a>
        ))}
      </nav>

      <div className="mt-14 space-y-16">
        {TECH.map((cat, ci) => {
          const a = accent[cat.accent];
          return (
            <section
              key={cat.id}
              id={cat.id}
              aria-labelledby={`${cat.id}-t`}
              className="scroll-mt-28"
            >
              <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-dim uppercase">
                    0{ci + 1}
                  </p>
                  <h2
                    id={`${cat.id}-t`}
                    className="mt-1 font-display text-2xl font-medium tracking-tight"
                  >
                    {cat.title}
                  </h2>
                </div>
                <p className="hidden max-w-xs text-right text-sm text-mist sm:block">{cat.blurb}</p>
              </div>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((t) => (
                  <li
                    key={t.name}
                    className={cx(
                      "group relative overflow-hidden rounded-card border border-white/10 bg-panel p-5 transition duration-300 hover:-translate-y-1",
                      a.hover,
                    )}
                  >
                    <span
                      aria-hidden
                      className={cx(
                        "absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent opacity-0 transition group-hover:opacity-100",
                        a.line,
                      )}
                    />
                    <div className="flex items-center gap-4">
                      <span
                        className={cx(
                          "grid size-12 shrink-0 place-items-center rounded-xl border font-mono text-sm font-semibold",
                          a.chip,
                        )}
                      >
                        {t.mono}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium">{t.name}</h3>
                        <p className="text-sm text-mist">{t.note}</p>
                      </div>
                    </div>
                    <p className="mt-4 border-t border-white/8 pt-3 font-mono text-[11px] text-dim">
                      <span className="text-mist">Used in</span> · {t.usedIn.join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
