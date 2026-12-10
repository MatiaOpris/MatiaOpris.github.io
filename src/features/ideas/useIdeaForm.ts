import { useCallback, useMemo, useState, type FormEvent } from "react";
import {
  canSendDirect,
  DeliveryError,
  isOnCooldown,
  openMailApp,
  sendViaWeb3Forms,
} from "./delivery";
import { EMPTY_DRAFT, normalizeIdea, type IdeaDraft } from "./sanitize";

/**
 * edit    – filling in the form
 * sending – request in flight (direct delivery)
 * sent    – delivered
 * mail    – email app opened (fallback delivery); idea shown so it can be copied
 * error   – delivery failed; idea shown so it can be copied or retried
 */
export type IdeaPhase = "edit" | "sending" | "sent" | "mail" | "error";

/** State and actions for the idea box. The UI components stay free of delivery logic. */
export function useIdeaForm() {
  const [draft, setDraft] = useState<IdeaDraft>(EMPTY_DRAFT);
  const [phase, setPhase] = useState<IdeaPhase>("edit");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const idea = useMemo(() => normalizeIdea(draft), [draft]);

  const update = useCallback(<K extends keyof IdeaDraft>(key: K, value: IdeaDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    setDraft(EMPTY_DRAFT);
    setPhase("edit");
    setError("");
    setCopied(false);
  }, []);

  const backToEdit = useCallback(() => setPhase("edit"), []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase === "sending") return;

    // Honeypot: bots fill the hidden field. Pretend it worked and send nothing.
    if (new FormData(event.currentTarget).get("botcheck")) {
      setPhase("sent");
      return;
    }
    if (!idea.isComplete) {
      setError("Please fill in the idea and its details.");
      return;
    }

    setError("");
    if (!canSendDirect()) {
      openMailApp(idea);
      setPhase("mail");
      return;
    }
    if (isOnCooldown()) {
      setError("Please wait a minute before sending another idea.");
      setPhase("error");
      return;
    }

    setPhase("sending");
    try {
      await sendViaWeb3Forms(idea);
      setPhase("sent");
    } catch (e) {
      setError(e instanceof DeliveryError ? e.message : "Could not send the idea.");
      setPhase("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(idea.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return { draft, update, idea, phase, error, copied, submit, reset, backToEdit, copy };
}

export type IdeaForm = ReturnType<typeof useIdeaForm>;
