"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Photo } from "./photos";
import { prefersReducedMotion } from "../shared/motion";

interface PhotoThumbsProps {
  photos: Photo[];
  index: number;
  onSelect: (index: number) => void;
  className?: string;
}

export default function PhotoThumbs({ photos, index, onSelect, className = "" }: PhotoThumbsProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep the active thumbnail in view without scrolling the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[index];
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({
        left: left - (strip.clientWidth - thumb.offsetWidth) / 2,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  }, [index, photos]);

  return (
    <div
      ref={stripRef}
      role="group"
      aria-label="Choose a photo"
      className={`relative flex gap-1 overflow-x-auto pb-1 md:gap-[10px] ${className}`}
    >
      {photos.map((photo, i) => {
        const on = i === index;
        return (
          <button
            key={photo.id}
            type="button"
            ref={(el) => {
              thumbRefs.current[i] = el;
            }}
            onClick={() => onSelect(i)}
            aria-label={`Show photo ${i + 1}: ${photo.title}`}
            aria-current={on ? "true" : undefined}
            className={`w-14 shrink-0 rounded-md border-2 p-0.5 md:w-[94px] md:p-[3px] ${
              on ? "border-primary-red" : "border-transparent hover:border-[#ccd3dc]"
            }`}
          >
            <span className="relative block h-11 overflow-hidden rounded-[3px] md:h-[55px]">
              <Image src={photo.src} alt="" fill sizes="94px" className="object-cover" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
