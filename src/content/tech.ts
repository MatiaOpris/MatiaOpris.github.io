export type Tech = { name: string; mono: string; note: string; usedIn: string[] };
export type TechCategory = {
  id: string;
  title: string;
  blurb: string;
  accent: "cyan" | "violet" | "volt" | "ice";
  items: Tech[];
};

// `usedIn` names the repositories where a tool appears. No skill levels, on purpose.
export const TECH: TechCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "What I reach for to think in code.",
    accent: "cyan",
    items: [
      {
        name: "TypeScript",
        mono: "TS",
        note: "Apps, desktop shells and APIs",
        usedIn: ["MedConnect", "Connect-Four", "GamesCentre"],
      },
      {
        name: "Python",
        mono: "PY",
        note: "FastAPI services and AI engines",
        usedIn: ["Connect-Four", "GamesCentre", "Movyo"],
      },
      {
        name: "C++",
        mono: "C++",
        note: "Object-oriented desktop software",
        usedIn: ["LifeAfterSchool"],
      },
      {
        name: "Java",
        mono: "JV",
        note: "Interpreters and language tooling",
        usedIn: ["ToyLanguageInterpreter"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Interfaces for web and desktop.",
    accent: "violet",
    items: [
      {
        name: "React",
        mono: "Re",
        note: "Web and Electron front ends",
        usedIn: ["MedConnect", "Connect-Four"],
      },
      {
        name: "Next.js",
        mono: "Nx",
        note: "Full-stack web apps",
        usedIn: ["GamesCentre", "Movyo"],
      },
      { name: "Tailwind CSS", mono: "Tw", note: "Utility-first styling", usedIn: ["GamesCentre"] },
      { name: "Qt Widgets", mono: "Qt", note: "Native desktop UI", usedIn: ["LifeAfterSchool"] },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "APIs, services and data layers.",
    accent: "cyan",
    items: [
      { name: "NestJS", mono: "Ns", note: "Structured TypeScript APIs", usedIn: ["MedConnect"] },
      {
        name: "FastAPI",
        mono: "Fa",
        note: "Python APIs and modular monoliths",
        usedIn: ["Connect-Four", "GamesCentre", "Movyo"],
      },
      { name: "Prisma", mono: "Pr", note: "Type-safe database access", usedIn: ["MedConnect"] },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Where the data lives.",
    accent: "violet",
    items: [
      {
        name: "PostgreSQL",
        mono: "Pg",
        note: "Relational modelling, GiST constraints",
        usedIn: ["MedConnect"],
      },
      {
        name: "Supabase",
        mono: "Sb",
        note: "Auth, row-level security, Edge Functions",
        usedIn: ["Connect-Four"],
      },
      { name: "MongoDB", mono: "Mg", note: "Document storage through PyMongo", usedIn: ["Movyo"] },
    ],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    blurb: "How the work gets organised and shared.",
    accent: "volt",
    items: [
      { name: "Git", mono: "Gt", note: "Version control", usedIn: ["All projects"] },
      {
        name: "GitHub",
        mono: "Gh",
        note: "Public repositories since 2020",
        usedIn: ["All projects"],
      },
      {
        name: "Monorepos",
        mono: "Mo",
        note: "Shared code across web and desktop",
        usedIn: ["MedConnect"],
      },
    ],
  },
  {
    id: "other",
    title: "Other Technologies",
    blurb: "Ideas and platforms I keep exploring.",
    accent: "ice",
    items: [
      {
        name: "Electron",
        mono: "El",
        note: "Cross-platform desktop apps",
        usedIn: ["MedConnect", "Connect-Four"],
      },
      { name: "Tauri", mono: "Ta", note: "Lightweight desktop shells", usedIn: ["MedConnect"] },
      { name: "Minimax AI", mono: "Mm", note: "Game-tree search", usedIn: ["GamesCentre"] },
      {
        name: "HMAC signing",
        mono: "Hm",
        note: "Authenticated service calls",
        usedIn: ["Connect-Four"],
      },
      {
        name: "Interpreters",
        mono: "In",
        note: "Parsing and executing a small language",
        usedIn: ["ToyBox", "ToyLanguageInterpreter"],
      },
    ],
  },
];
