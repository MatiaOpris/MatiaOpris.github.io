import { MailIcon } from "@/components/Icons";
import { Button } from "@/components/ui";
import { cx } from "@/lib/cx";
import { canSendDirect } from "./delivery";
import { LIMITS } from "./sanitize";
import type { IdeaForm as IdeaFormState } from "./useIdeaForm";

const KINDS = ["Web app", "Game", "Automation", "Dev tool", "Something else"];

const labelClass = "font-mono text-[11px] tracking-[0.16em] text-dim uppercase";
const fieldClass =
  "mt-2 w-full rounded-xl border border-white/12 bg-ink/60 px-4 py-3 text-base text-ice placeholder:text-dim transition focus:border-cyan focus:bg-ink focus:outline-none focus:ring-2 focus:ring-cyan/30";

/** The editable form: type picker, idea, details and optional reply contact. */
export default function IdeaFormView({
  form,
  onCancel,
}: {
  form: IdeaFormState;
  onCancel: () => void;
}) {
  const { draft, update, phase, error, submit } = form;

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <p className="text-sm text-mist">
        Throw an idea my way — a tool, a game, something that should be automated. Every suggestion
        gets read.
      </p>

      <fieldset>
        <legend className={labelClass}>Type</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {KINDS.map((kind) => (
            <label key={kind} className="cursor-pointer">
              <input
                type="radio"
                name="kind"
                value={kind}
                checked={draft.kind === kind}
                onChange={() => update("kind", kind)}
                className="peer sr-only"
              />
              <span
                className={cx(
                  "inline-flex min-h-10 items-center rounded-full border px-4 font-mono text-xs transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan",
                  draft.kind === kind
                    ? "border-cyan bg-cyan text-obsidian"
                    : "border-white/12 bg-white/[0.03] text-mist hover:border-cyan/50 hover:text-ice",
                )}
              >
                {kind}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className={labelClass}>Idea in one line</span>
        <input
          required
          maxLength={LIMITS.title}
          autoComplete="off"
          value={draft.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="e.g. A tool that explains my git history"
          className={fieldClass}
        />
      </label>

      <label className="block">
        <span className={labelClass}>Details</span>
        <textarea
          required
          rows={4}
          maxLength={LIMITS.details}
          value={draft.details}
          onChange={(e) => update("details", e.target.value)}
          placeholder="What problem does it solve? Who is it for?"
          className={cx(fieldClass, "resize-y")}
        />
      </label>

      <label className="block">
        <span className={labelClass}>
          Your name or email <span className="tracking-normal normal-case">(optional)</span>
        </span>
        <input
          maxLength={LIMITS.from}
          autoComplete="off"
          value={draft.from}
          onChange={(e) => update("from", e.target.value)}
          placeholder="So I can reply"
          className={fieldClass}
        />
      </label>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      {error && (
        <p role="alert" className="text-sm text-[#ff9a9a]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          type="submit"
          disabled={phase === "sending"}
          icon={<MailIcon width={18} height={18} />}
        >
          {phase === "sending" ? "Sending…" : "Send idea"}
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
      <p className="text-xs text-dim">
        {canSendDirect()
          ? "Sent privately through Web3Forms, a free form service. Nothing is stored on this site."
          : "Your idea is only sent to my inbox. Nothing is stored on this site."}
      </p>
    </form>
  );
}
