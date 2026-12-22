import { useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** One frame or film over the page. A native modal dialog, so Escape, focus
 *  trapping and returning focus to the opener come from the browser. */
const Lightbox = ({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) => {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: its cleanup closes the dialog while it is still in the page,
  // which is what lets the browser hand focus back.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={onClose}
      className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none bg-background/95 text-foreground"
    >
      <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-4 md:p-10">
        <button
          type="button"
          aria-label="ปิด"
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-11 h-11 grid place-items-center border border-foreground/30 text-foreground/80 hover:border-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default Lightbox;
