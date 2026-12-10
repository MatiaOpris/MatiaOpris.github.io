import { SectionHeading, container } from "@/components/ui";
import Timeline from "@/features/journey/Timeline";
import { JOURNEY } from "@/content";

// Swatch classes match the dot colours in Timeline.tsx.
const legend = [
  ["Personal", "bg-volt"],
  ["Education", "bg-cyan"],
  ["Projects", "bg-violet-soft"],
  ["Technical", "bg-ice"],
  ["Professional", "border border-dashed border-dim"],
];

export default function Journey() {
  return (
    <div className={`${container} pt-36`}>
      <SectionHeading
        as="h1"
        index="05"
        label="Journey"
        title={
          <>
            One commit at a time, <span className="text-cyan">still in progress</span>.
          </>
        }
        lead="Only what can be verified is listed. Dashed entries are open slots, kept ready for what comes next."
      />
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
        {legend.map(([l, c]) => (
          <li
            key={l}
            className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-mist"
          >
            <span aria-hidden className={`size-2.5 rounded-full ${c}`} />
            {l}
          </li>
        ))}
      </ul>
      <div className="mt-14 max-w-4xl">
        <Timeline items={JOURNEY} />
      </div>
    </div>
  );
}
