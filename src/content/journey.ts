export type JourneyItem = {
  kind: "Personal" | "Education" | "Projects" | "Technical" | "Professional" | "Next";
  when: string;
  title: string;
  body: string;
  ghost?: boolean;
};

// Only verifiable entries. `ghost` items render as dashed open slots for future milestones.
export const JOURNEY: JourneyItem[] = [
  {
    kind: "Personal",
    when: "Oct 2020",
    title: "Joined GitHub",
    body: "Created my GitHub account — the place where my projects and experiments now live in public.",
  },
  {
    kind: "Education",
    when: "Ongoing",
    title: "Studying Computer Science",
    body: "Building the theory behind the tools I use every day, one concept and one project at a time.",
  },
  {
    kind: "Projects",
    when: "On GitHub",
    title: "Object-oriented and language projects",
    body: "LifeAfterSchool, an OOP event manager in C++ and Qt, plus ToyBox and ToyLanguageInterpreter for exploring how interpreters work.",
  },
  {
    kind: "Technical",
    when: "On GitHub",
    title: "Full-stack builds, published",
    body: "MedConnect, Connect-Four and GamesCentre: web, desktop and AI-backed services combining TypeScript and Python.",
  },
  {
    kind: "Professional",
    when: "Open slot",
    title: "Internships and roles",
    body: "Professional experience will appear here when there is something real to add.",
    ghost: true,
  },
  {
    kind: "Next",
    when: "Next",
    title: "The next interesting thing",
    body: "A new repository, a new idea, or a collaboration — to be written.",
    ghost: true,
  },
];
