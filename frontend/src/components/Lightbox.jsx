import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

/** Full-screen figure viewer. Esc, backdrop click or the close button dismisses it. */
export default function Lightbox({ src, alt, title, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <span className="pixel-font lightbox-title">{title}</span>
          <button
            ref={closeRef}
            type="button"
            className="pixel-btn pixel-btn-yellow pixel-btn-sm"
            onClick={onClose}
          >
            CLOSE
          </button>
        </div>
        <img src={src} alt={alt} className="lightbox-img" />
      </div>
    </div>,
    document.body,
  );
}
