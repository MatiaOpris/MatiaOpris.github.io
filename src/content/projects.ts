import { PROFILE } from "./profile";

export type VisualKind =
  | "medconnect"
  | "connect4"
  | "games"
  | "events"
  | "movies"
  | "toybox"
  | "interp";

export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  language: string;
  github: string;
  demo?: string;
  /** Featured projects also appear on the Home page. */
  featured: boolean;
  visual: VisualKind;
};

const gh = (repo: string) => `${PROFILE.github}/${repo}`;

/** Shown in this exact order: GamesCentre, Connect-Four, MedConnect, then the rest. Do not sort alphabetically. */
export const PROJECTS: Project[] = [
  {
    slug: "gamescentre",
    name: "GamesCentre",
    category: "Gaming platform",
    kind: "Full-stack web",
    summary: "A web gaming platform with seven classic games and a FastAPI back end.",
    description:
      "A full-stack web gaming platform built with Next.js and a Python FastAPI modular monolith, featuring seven classic games with isolated anonymous sessions.",
    highlights: [
      "Next.js front end in TypeScript and Tailwind CSS",
      "Python FastAPI modular monolith on the back end",
      "Seven games: Snake, Game of Life, Order & Chaos, Connect Four (Minimax AI), Hangman, Scramble and Battleship",
      "Isolated anonymous sessions",
    ],
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "Python", "FastAPI"],
    language: "Python",
    github: gh("GamesCentre"),
    featured: true,
    visual: "games",
  },
  {
    slug: "connect-four",
    name: "Connect-Four",
    category: "Secure desktop game",
    kind: "Desktop app + AI service",
    summary: "A security-hardened Connect Four desktop app with a Python AI engine.",
    description:
      "A security-hardened Connect Four desktop app built with Electron, React, TypeScript and Supabase, backed by a Python AI engine over HMAC-signed FastAPI.",
    highlights: [
      "Electron desktop client written in React and TypeScript",
      "Supabase Auth, row-level security and Edge Functions",
      "Python AI engine exposed through FastAPI",
      "Requests to the engine are HMAC-signed",
    ],
    tags: ["TypeScript", "React", "Electron", "Supabase", "Python", "FastAPI"],
    language: "TypeScript",
    github: gh("Connect-Four"),
    featured: true,
    visual: "connect4",
  },
  {
    slug: "medconnect",
    name: "MedConnect",
    category: "Healthcare platform",
    kind: "Web & Desktop",
    summary: "A medical appointment and telemedicine platform for web and desktop.",
    description:
      "A modern medical appointment and telemedicine platform for web and desktop, built as a TypeScript monorepo with video consultations and AI triage.",
    highlights: [
      "Web and desktop clients sharing one TypeScript monorepo",
      "React front end with a NestJS back end and a Prisma data layer",
      "PostgreSQL with GiST-based overlap prevention for scheduling",
      "Tauri and Electron desktop shells",
      "Video consultations and AI triage",
    ],
    tags: ["TypeScript", "React", "NestJS", "PostgreSQL", "Prisma", "Tauri", "Electron"],
    language: "TypeScript",
    github: gh("MedConnect"),
    featured: true,
    visual: "medconnect",
  },
  {
    slug: "movyo",
    name: "Movyo",
    category: "Movie catalog",
    kind: "Full-stack web",
    summary: "A full-stack movie catalog web app.",
    description:
      "A full-stack movie catalog web app built with FastAPI, MongoDB (PyMongo) and Next.js.",
    highlights: ["FastAPI back end", "MongoDB through PyMongo", "Next.js front end"],
    tags: ["Python", "FastAPI", "MongoDB", "Next.js"],
    language: "Python",
    github: gh("Movyo"),
    featured: false,
    visual: "movies",
  },
  {
    slug: "lifeafterschool",
    name: "LifeAfterSchool",
    category: "Event management",
    kind: "Desktop app",
    summary: "An OOP event management application built with Qt.",
    description:
      "An object-oriented event management desktop application written in C++ with Qt Widgets, a Model-View architecture and Undo/Redo support.",
    highlights: ["C++ with Qt Widgets", "Model-View architecture", "Undo/Redo support"],
    tags: ["C++", "Qt"],
    language: "C++",
    github: gh("LifeAfterSchool"),
    featured: false,
    visual: "events",
  },
  {
    slug: "toybox",
    name: "ToyBox",
    category: "Language tooling",
    kind: "Sandbox",
    summary: "A sandbox to write, compile and step through Toy Language programs.",
    description: "A sandbox where you write, compile, and step through Toy Language programs.",
    highlights: ["Write Toy Language programs", "Compile them", "Step through execution"],
    tags: ["Interpreters", "Toy Language"],
    language: "—",
    github: gh("ToyBox"),
    featured: false,
    visual: "toybox",
  },
  {
    slug: "toy-language-interpreter",
    name: "ToyLanguageInterpreter",
    category: "Language tooling",
    kind: "Interpreter",
    summary: "An interpreter project written in Java.",
    description: "An interpreter for the Toy Language, written in Java.",
    highlights: ["Written in Java", "Interpreter for the Toy Language"],
    tags: ["Java", "Interpreters", "Toy Language"],
    language: "Java",
    github: gh("ToyLanguageInterpreter"),
    featured: false,
    visual: "interp",
  },
];

export const FILTERS = [
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "FastAPI",
  "PostgreSQL",
  "C++",
  "Java",
];
