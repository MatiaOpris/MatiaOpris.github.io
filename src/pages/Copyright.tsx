import { SectionHeading, TextLink, container } from "@/components/ui";
import { COPYRIGHT_SECTIONS, PROFILE } from "@/content";

export default function Copyright() {
  return (
    <div className={`${container} pt-36`}>
      <SectionHeading
        as="h1"
        label="Legal"
        title={
          <>
            Copyright <span className="text-cyan">policy</span>.
          </>
        }
        lead="A plain-language summary of how the content on this portfolio can be used. It is general information, not legal advice."
      />

      <ol className="mt-14 max-w-3xl divide-y divide-white/10 border-y border-white/10">
        {COPYRIGHT_SECTIONS.map((s, i) => (
          <li key={s.title} className="grid gap-3 py-8 md:grid-cols-[3.5rem_1fr] md:gap-x-6">
            <span className="font-mono text-xs tracking-widest text-dim">0{i + 1}</span>
            <div>
              <h2 className="font-display text-lg font-medium tracking-tight">{s.title}</h2>
              <p className="mt-3 text-mist">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        <TextLink href={PROFILE.github} external>
          GitHub
        </TextLink>
        <TextLink href={PROFILE.linkedin} external>
          LinkedIn
        </TextLink>
      </div>
    </div>
  );
}
