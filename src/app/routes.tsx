import type { ReactNode } from "react";
import { PROJECTS } from "@/content";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Copyright from "@/pages/Copyright";
import Home from "@/pages/Home";
import Journey from "@/pages/Journey";
import ProjectDetail from "@/pages/ProjectDetail";
import Projects from "@/pages/Projects";
import Tech from "@/pages/Tech";

export type ResolvedRoute = { title: string; element: ReactNode };

type Route = {
  /** Matched against the hash path, e.g. `/projects/medconnect`. Capture groups become `params`. */
  pattern: RegExp;
  render: (params: string[]) => ResolvedRoute;
};

/** The site map. To add a page: create it in src/pages and add a line here (and in content/navigation.ts for the menu). */
const ROUTES: Route[] = [
  { pattern: /^\/about$/, render: () => ({ title: "About", element: <About /> }) },
  { pattern: /^\/projects$/, render: () => ({ title: "Projects", element: <Projects /> }) },
  {
    pattern: /^\/projects\/([^/]+)$/,
    render: ([slug]) => ({
      title: PROJECTS.find((p) => p.slug === slug)?.name ?? "Project",
      element: <ProjectDetail slug={slug} />,
    }),
  },
  { pattern: /^\/tech$/, render: () => ({ title: "Tech Stack", element: <Tech /> }) },
  { pattern: /^\/journey$/, render: () => ({ title: "Journey", element: <Journey /> }) },
  { pattern: /^\/contact$/, render: () => ({ title: "Contact", element: <Contact /> }) },
  {
    pattern: /^\/copyright$/,
    render: () => ({ title: "Copyright Policy", element: <Copyright /> }),
  },
];

/** Unknown paths fall back to Home. */
export function resolveRoute(path: string): ResolvedRoute {
  for (const route of ROUTES) {
    const match = route.pattern.exec(path);
    if (match) return route.render(match.slice(1));
  }
  return { title: "Home", element: <Home /> };
}
