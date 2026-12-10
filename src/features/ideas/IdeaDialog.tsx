import { useEffect, useRef } from "react";
import { BoltIcon, CloseIcon } from "@/components/Icons";
import IdeaFallback from "./IdeaFallback";
import IdeaFormView from "./IdeaFormView";
import IdeaSent from "./IdeaSent";
import { useIdeaForm, type IdeaPhase } from "./useIdeaForm";

const TITLES: Record<IdeaPhase, string> = {
  edit: "What should I build next?",
  sending: "What should I build next?",
  sent: "Idea received",
  mail: "Idea ready to send",
  error: "That didn't go through",
};

/**
 * "Suggest an experiment" modal built on the native <dialog> element
 * (focus trap, Esc to close and top-layer rendering come for free).
 */
export default function IdeaDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const form = useIdeaForm();
  const { phase, reset } = form;

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const resetRef = useRef(reset);
  resetRef.current = reset;

  const close = () => dialogRef.current?.close();

  // Native `close` fires for Esc, backdrop click and the buttons alike.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.body.style.overflow = "";
      onCloseRef.current();
      setTimeout(() => resetRef.current(), 200); // clear after the dialog is gone
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // Sync the open prop with the dialog element and lock page scroll while it is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!open && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="idea-title"
      onClick={(e) => e.target === dialogRef.current && close()}
      className="menu-in m-auto max-h-[92svh] w-[min(94vw,36rem)] overflow-visible bg-transparent p-0 text-ice backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
    >
      {/* Clipped, rounded shell. The scroller inside keeps its scrollbar clear of the corners. */}
      <div className="relative overflow-hidden rounded-panel border border-cyan/25 bg-panel shadow-[0_0_0_1px_rgb(101_231_255/.1),0_50px_120px_-40px_rgb(101_231_255/.35)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-violet/25 blur-3xl"
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-5 z-10 grid size-11 place-items-center rounded-full border border-white/10 text-mist transition hover:border-cyan/60 hover:text-ice"
        >
          <CloseIcon width={18} height={18} />
        </button>

        <div className="thin-scroll max-h-[92svh] overflow-x-hidden overflow-y-auto overscroll-contain p-6 sm:p-8">
          <div className="relative">
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-cyan uppercase">
              <BoltIcon className="size-3.5" /> Next experiment
            </p>
            <h2
              id="idea-title"
              className="mt-3 pr-10 font-display text-2xl font-medium tracking-tight"
            >
              {TITLES[phase]}
            </h2>

            {phase === "edit" || phase === "sending" ? (
              <IdeaFormView form={form} onCancel={close} />
            ) : phase === "sent" ? (
              <IdeaSent form={form} onDone={close} />
            ) : (
              <IdeaFallback form={form} onDone={close} />
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
