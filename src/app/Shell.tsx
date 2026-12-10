import { useEffect } from "react";
import { Footer, Nav } from "@/components/layout";
import { TransitionOverlay } from "@/features/transition";
import { useRoute } from "@/lib/router";
import { resolveRoute } from "./routes";

/** Page chrome: background, skip link, navigation, current page, footer and the transition overlay. */
export default function Shell() {
  const { path } = useRoute();
  const { title, element } = resolveRoute(path);

  useEffect(() => {
    document.title = `${title} — Matia Opriș`;
  }, [title]);

  return (
    <>
      <div aria-hidden className="bg-field" />
      <a
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-full bg-cyan px-4 py-2 text-sm font-semibold text-obsidian focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} key={path} className="page-enter outline-none">
        {element}
      </main>
      <Footer />
      <TransitionOverlay />
      {/* Announces page changes to screen readers */}
      <div aria-live="polite" className="sr-only">
        {title}
      </div>
    </>
  );
}
