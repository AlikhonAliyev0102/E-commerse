import { useEffect } from "react";
import Button from "./Button";

/**
 * Reusable modal with overlay, title, and actions.
 */
export default function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (open) {
      const handleEscape = (e) => e.key === "Escape" && onClose();
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "";
      };
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-luxury-offwhite rounded-sm shadow-card-hover max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col">
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-luxury-cream">
            <h2 id="modal-title" className="font-display text-lg font-semibold text-luxury-black">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-luxury-stone hover:text-luxury-charcoal transition-colors rounded-sm hover:bg-luxury-cream"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        <div className="p-4 overflow-y-auto flex-1">{children}</div>
        {footer && <div className="p-4 border-t border-luxury-cream flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
