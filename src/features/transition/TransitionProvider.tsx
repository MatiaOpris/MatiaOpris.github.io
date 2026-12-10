import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { makeBolt, type Bolt } from "@/lib/bolt";
import { useEffectsPreference } from "./useEffectsPreference";

/** Timing (ms). Keep in sync with the keyframes in index.css. The page swaps while the burst covers the screen. */
export const TRANSITION_TOTAL = 440;
export const TRANSITION_SWAP = 170;

type TransitionValue = {
  /** Lightning effects enabled by the user. */
  effects: boolean;
  setEffects: (on: boolean) => void;
  /** Current bolt shape while a transition is playing, otherwise null. */
  bolt: Bolt | null;
  /** Changes on every run so the overlay restarts its animations. */
  runId: number;
  /** Plays the transition, calling `commit` at the swap point. Commits immediately when effects are off. */
  run: (commit: () => void) => void;
};

const TransitionContext = createContext<TransitionValue | null>(null);

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const [effects, setEffects] = useEffectsPreference();
  const [bolt, setBolt] = useState<Bolt | null>(null);
  const [runId, setRunId] = useState(0);
  const timers = useRef<number[]>([]);

  const run = useCallback(
    (commit: () => void) => {
      timers.current.forEach(clearTimeout);
      timers.current = [];

      if (!effects || prefersReducedMotion()) {
        commit();
        setBolt(null);
        return;
      }
      setBolt(makeBolt((Math.random() * 1e9) | 0));
      setRunId((n) => n + 1);
      timers.current.push(
        window.setTimeout(commit, TRANSITION_SWAP),
        window.setTimeout(() => setBolt(null), TRANSITION_TOTAL),
      );
    },
    [effects],
  );

  const value = useMemo(
    () => ({ effects, setEffects, bolt, runId, run }),
    [effects, setEffects, bolt, runId, run],
  );
  return <TransitionContext.Provider value={value}>{children}</TransitionContext.Provider>;
}

export function usePageTransition(): TransitionValue {
  const value = useContext(TransitionContext);
  if (!value) throw new Error("usePageTransition must be used inside <TransitionProvider>");
  return value;
}
