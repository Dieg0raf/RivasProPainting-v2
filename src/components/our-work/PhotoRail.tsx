"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Photo } from "./photos";
import { prefersReducedMotion } from "../shared/motion";

interface PhotoRailProps {
  photos: Photo[];
  index: number;
  onIndexChange: (index: number) => void;
  onOpenFull: (index: number, preview?: string) => void;
  compact?: boolean;
}

/**
 * Swipeable, scroll-snapped strip of photos. Native horizontal scrolling
 * handles touch swipes; the settled scroll position is reported back as the
 * current index, and index changes from elsewhere scroll the strip.
 */
export default function PhotoRail({
  photos,
  index,
  onIndexChange,
  onOpenFull,
  compact = false,
}: PhotoRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastPhotos = useRef(photos);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const indexFromScroll = () => {
    const track = trackRef.current;
    const [first, second] = slideRefs.current;
    if (!track || !first || !second) return 0;
    const step = second.offsetLeft - first.offsetLeft;
    return Math.min(photos.length - 1, Math.max(0, Math.round(track.scrollLeft / step)));
  };

  // Scroll the strip when the index is changed from outside (thumbs, keys, pager).
  useEffect(() => {
    const track = trackRef.current;
    const first = slideRefs.current[0];
    const target = slideRefs.current[index];
    if (!track || !first || !target) return;
    const listChanged = lastPhotos.current !== photos;
    lastPhotos.current = photos;
    if (!listChanged && indexFromScroll() === index) return;
    track.scrollTo({
      left: target.offsetLeft - first.offsetLeft,
      behavior: listChanged || prefersReducedMotion() ? "auto" : "smooth",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, photos]);

  // Keep the active slide aligned when the layout width changes.
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      const first = slideRefs.current[0];
      const target = slideRefs.current[index];
      if (track && first && target) track.scrollTo({ left: target.offsetLeft - first.offsetLeft });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index]);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  const handleScroll = () => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const next = indexFromScroll();
      if (next !== index) onIndexChange(next);
    }, 120);
  };

  const height = compact ? "h-[218px] md:h-[300px]" : "h-[337px] md:h-[450px]";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Project photos"
      className="relative mt-[14px] md:mt-[18px]"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory gap-[10px] overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <div
            key={photo.id}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${photos.length}`}
            aria-hidden={i === index ? undefined : true}
            className="relative shrink-0 basis-[92%] snap-start overflow-hidden rounded-md md:basis-full"
          >
            <button
              type="button"
              tabIndex={i === index ? 0 : -1}
              data-photo-id={photo.id}
              aria-haspopup="dialog"
              onClick={(event) => onOpenFull(i, event.currentTarget.querySelector("img")?.currentSrc)}
              aria-label={`View full photo: ${photo.title}`}
              className="group block w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-red"
            >
              <span className={`relative block ${height}`}>
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 1200px"
                  priority={i === 0}
                  className="object-cover"
                />
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-[15px] right-[15px] rounded bg-[#051f45dc] px-[14px] py-[10px] text-[13px] font-semibold text-white group-hover:underline group-hover:underline-offset-4 md:text-[15px]"
              >
                Full photo
              </span>
            </button>
          </div>
        ))}
        {/* Trailing space so the last slide can snap while the next one peeks on phones. */}
        <div aria-hidden="true" className="shrink-0 basis-[calc(8%-10px)] md:hidden" />
      </div>
    </div>
  );
}
