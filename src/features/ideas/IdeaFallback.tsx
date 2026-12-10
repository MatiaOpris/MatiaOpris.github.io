import { CheckIcon, CopyIcon } from "@/components/Icons";
import { Button } from "@/components/ui";
import { PROFILE } from "@/content";
import type { IdeaForm } from "./useIdeaForm";

/** Shown when the email app was opened, or when delivery failed. Keeps the idea so it is never lost. */
export default function IdeaFallback({ form, onDone }: { form: IdeaForm; onDone: () => void }) {
  const { phase, error, idea, copied, copy, backToEdit } = form;
  return (
    <div className="mt-6 space-y-5">
      {phase === "error" ? (
        <p role="alert" className="text-sm text-mist">
          {error} Your idea is still here. Try again, or copy it and send it another way.
        </p>
      ) : (
        <p className="flex items-start gap-3 text-sm text-mist">
          <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-volt" />
          <span>
            Your email app should have opened with the idea pre-filled. If nothing happened, copy it
            and send it manually to <span className="font-mono text-ice">{PROFILE.email}</span>.
          </span>
        </p>
      )}
      <pre className="max-h-40 overflow-auto rounded-xl border border-white/10 bg-ink/60 p-4 font-mono text-xs whitespace-pre-wrap text-mist">
        {idea.message}
      </pre>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          onClick={copy}
          icon={
            copied ? (
              <CheckIcon width={16} height={16} className="text-volt" />
            ) : (
              <CopyIcon width={16} height={16} />
            )
          }
        >
          {copied ? "Copied" : "Copy idea"}
        </Button>
        <Button variant="ghost" onClick={backToEdit}>
          {phase === "error" ? "Try again" : "Edit"}
        </Button>
        {phase === "mail" && <Button onClick={onDone}>Done</Button>}
      </div>
    </div>
  );
}
