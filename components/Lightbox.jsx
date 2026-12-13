"use client";
// Full-screen picture viewer. Arrow keys or swipes move between pictures,
// Escape or the close button exits.

import { useEffect, useRef } from "react";
import Image from "next/image";
import Icon from "./Icon";

export default function Lightbox({ images, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const count = images.length;
  const open = index !== null;

  // Opens/closes the native <dialog> in step with `index`.
  useEffect(() => {
    const d = dialogRef.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Keyboard: left and right arrows.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      if (e.key === "ArrowRight") onChange((index + 1) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, count, onChange]);

  // Swipe: remember where the finger started, compare where it ended.
  function onPointerDown(e) { touchStart.current = e.clientX; }
  function onPointerUp(e) {
    if (touchStart.current === null) return;
    const dx = e.clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > 50) onChange((index + (dx < 0 ? 1 : -1) + count) % count);
  }

  const img = open ? images[index] : null;
  return (
    <dialog ref={dialogRef} className="lightbox" onClose={onClose} aria-label="Photo viewer">
      {img && (
        <>
          <div className="lightbox-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
            <Image key={img.src} src={img.src} alt={img.caption} fill sizes="100vw" />
          </div>
          <p className="lightbox-caption">
            <span>{img.caption}</span>
            <span>{index + 1} of {count}</span>
          </p>
          <button className="icon-button lightbox-close" onClick={onClose} aria-label="Close viewer">
            <Icon name="close" />
          </button>
          {count > 1 && (
            <>
              <button className="icon-button lightbox-nav prev" onClick={() => onChange((index - 1 + count) % count)} aria-label="Previous photo">
                <Icon name="left" />
              </button>
              <button className="icon-button lightbox-nav next" onClick={() => onChange((index + 1) % count)} aria-label="Next photo">
                <Icon name="right" />
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
