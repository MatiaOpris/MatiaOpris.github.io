import { CheckIcon } from "@/components/Icons";
import { Button } from "@/components/ui";
import type { IdeaForm } from "./useIdeaForm";

/** Shown after a successful direct delivery. */
export default function IdeaSent({ form, onDone }: { form: IdeaForm; onDone: () => void }) {
  return (
    <div className="mt-6 space-y-5">
      <p className="flex items-start gap-3 text-sm text-mist">
        <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-volt" />
        Thanks! Your idea is on its way to me. I read every one.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={onDone}>Done</Button>
        <Button variant="ghost" onClick={form.reset}>
          Send another
        </Button>
      </div>
    </div>
  );
}
