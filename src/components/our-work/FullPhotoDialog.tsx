"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FocusTrap } from "focus-trap-react";
import { Photo } from "./photos";

interface FullPhotoDialogProps {
  photos: Photo[];
  index: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

const SWIPE_DISTANCE = 45;

const controlButton =
  "p-3 font-semibold text-white hover:underline hover:underline-offset-4 disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

/** Full-frame view of one photo. Escape closes; arrow keys and swipes move. */
export default function FullPhotoDialog({
  photos,
  index,
  onPrev,
  onNext,
  onClose,
}: FullPhotoDialogProps) {
  const photo = photos[index];
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  if (!photo) return null;

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onNext();
      else onPrev();
    }
  };

  const single = photos.length < 2;

  return createPortal(
    <FocusTrap
      focusTrapOptions={{
        escapeDeactivates: false,
        allowOutsideClick: true,
        returnFocusOnDeactivate: true,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Full photo: ${photo.title}`}
        className="fixed inset-0 z-[100] flex flex-col bg-[#06182e] p-3 font-[Arial,Helvetica,sans-serif] text-white md:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onClose} className={controlButton}>
            <span aria-hidden="true">×</span> Close
          </button>
          <p aria-live="polite" aria-atomic="true" className="px-3 text-sm md:text-base">
            <span className="sr-only">{photo.title}, photo </span>
            {index + 1} of {photos.length}
          </p>
        </div>

        <div
          className="relative min-h-0 flex-1 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            key={photo.id}
            src={photo.src}
            alt={photo.title}
            fill
            sizes="100vw"
            priority
            className="object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onPrev} disabled={single} className={controlButton}>
            Previous
          </button>
          <p className="hidden truncate font-bold md:block">{photo.title}</p>
          <button type="button" onClick={onNext} disabled={single} className={controlButton}>
            Next
          </button>
        </div>
      </div>
    </FocusTrap>,
    document.body
  );
}
