import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { readHashLocation, type HashLocation } from "./hashLocation";

const RouterContext = createContext<HashLocation | null>(null);

type RouterProviderProps = {
  children: ReactNode;
  /**
   * Called when the URL hash changes. Receives `commit`, which actually switches the page.
   * Use it to delay the switch (e.g. while a transition plays). Defaults to committing immediately.
   */
  onNavigate?: (commit: () => void) => void;
};

/** Minimal hash router. Links are plain `<a href="#/route">`; this provider tracks the committed location. */
export default function RouterProvider({ children, onNavigate }: RouterProviderProps) {
  const [location, setLocation] = useState(readHashLocation);
  const onNavigateRef = useRef(onNavigate);
  onNavigateRef.current = onNavigate;

  useEffect(() => {
    const onHashChange = () => {
      const next = readHashLocation();
      const commit = () => {
        setLocation(next);
        window.scrollTo(0, 0);
      };
      if (onNavigateRef.current) onNavigateRef.current(commit);
      else commit();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const value = useMemo(() => location, [location]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRoute(): HashLocation {
  const value = useContext(RouterContext);
  if (!value) throw new Error("useRoute must be used inside <RouterProvider>");
  return value;
}
