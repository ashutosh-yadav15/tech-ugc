import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { PortfolioItem } from "../../types";

interface VideoDialogProps {
  item: PortfolioItem | null;
  onClose: () => void;
  returnFocusEl: HTMLElement | null;
}

export function VideoDialog({ item, onClose, returnFocusEl }: VideoDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Simple focus trap inside modal
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], video, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (returnFocusEl && document.contains(returnFocusEl)) {
        returnFocusEl.focus();
      }
    };
  }, [item, onClose, returnFocusEl]);

  return (
    <AnimatePresence>
      {item && item.videoUrl && (
        <motion.div
          className="video-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-dialog-title"
            className="video-dialog-panel"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="video-dialog-header">
              <div>
                <span className="portfolio-category-tag">
                  {item.status === "spec" ? "SPEC CONCEPT" : "CLIENT WORK"} · {item.category}
                </span>
                <h3 id="video-dialog-title" className="video-dialog-title">
                  {item.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="dialog-close-btn"
                onClick={onClose}
                aria-label="Close video preview"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <div className="video-dialog-media">
              <video
                src={item.videoUrl}
                poster={item.thumbnail}
                controls
                playsInline
                preload="metadata"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>

            <div className="video-dialog-body">
              <div className="video-dialog-meta">
                <span className="meta-pill">{item.format}</span>
                <span className="meta-pill">{item.language}</span>
                {item.duration && <span className="meta-pill">{item.duration}</span>}
              </div>
              <p style={{ margin: 0 }}>{item.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
