import type { ReactNode } from "react";
import Shell from "@/app/Shell";
import { TransitionProvider, usePageTransition } from "@/features/transition";
import { RouterProvider } from "@/lib/router";

/** Routes through the lightning transition: the router asks it to play before committing a page change. */
function TransitionedRouter({ children }: { children: ReactNode }) {
  const { run } = usePageTransition();
  return <RouterProvider onNavigate={run}>{children}</RouterProvider>;
}

export default function App() {
  return (
    <TransitionProvider>
      <TransitionedRouter>
        <Shell />
      </TransitionedRouter>
    </TransitionProvider>
  );
}
