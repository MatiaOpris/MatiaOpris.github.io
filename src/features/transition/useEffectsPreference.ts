import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "mo-effects";

/** User switch for lightning effects. Persisted, and mirrored on <html data-motion> so CSS can damp animations. */
export function useEffectsPreference() {
  const [effects, setEffectsState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.motion = effects ? "on" : "off";
  }, [effects]);

  const setEffects = useCallback((on: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    } catch {
      /* storage unavailable (private mode): the setting just won't persist */
    }
    setEffectsState(on);
  }, []);

  return [effects, setEffects] as const;
}
