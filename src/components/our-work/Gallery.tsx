"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FullPhotoDialog from "./FullPhotoDialog";
import GalleryFilters from "./GalleryFilters";
import GalleryGrid from "./GalleryGrid";
import PhotoCaption from "./PhotoCaption";
import PhotoRail from "./PhotoRail";
import PhotoThumbs from "./PhotoThumbs";
import QuoteLink from "./QuoteLink";
import { allPhotos, featuredPhotos, filterPhotos, PhotoFilter } from "./photos";

interface GalleryProps {
  /** Homepage version: the six featured photos in a rail, linking to /our-work. */
  compact?: boolean;
  initialFilter?: PhotoFilter;
}

type Mode = "grid" | "viewer";

const textLink =
  "border-b-2 border-primary-red py-[7px] text-sm font-semibold hover:no-underline md:text-lg";

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

export default function Gallery({ compact = false, initialFilter = "All photos" }: GalleryProps) {
  const [filter, setFilter] = useState<PhotoFilter>(initialFilter);
  const [mode, setMode] = useState<Mode>(compact ? "viewer" : "grid");
  const [index, setIndex] = useState(0);
  const [fullOpen, setFullOpen] = useState(false);

  const viewerRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocus = useRef<"viewer" | "tile" | null>(null);

  const photos = useMemo(
    () => (compact ? featuredPhotos : filterPhotos(allPhotos, filter)),
    [compact, filter]
  );
  const total = photos.length;
  const current = photos[Math.min(index, total - 1)];

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const closeFull = useCallback(() => setFullOpen(false), []);

  const changeFilter = (value: PhotoFilter) => {
    setFilter(value);
    setIndex(0);
  };

  const openViewer = (i: number) => {
    setIndex(i);
    setMode("viewer");
    pendingFocus.current = "viewer";
  };

  const backToGrid = useCallback(() => {
    setFullOpen(false);
    setMode("grid");
    pendingFocus.current = "tile";
  }, []);

  const openFull = (i: number) => {
    setIndex(i);
    setFullOpen(true);
  };

  // Move focus to whatever the user just switched to.
  useEffect(() => {
    const target = pendingFocus.current;
    pendingFocus.current = null;
    if (target === "viewer" && viewerRef.current) {
      viewerRef.current.scrollIntoView({ block: "start" });
      viewerRef.current.focus({ preventScroll: true });
    } else if (target === "tile") {
      const tile = tileRefs.current[index];
      tile?.focus({ preventScroll: true });
      tile?.scrollIntoView({ block: "center" });
    }
  }, [mode, index]);

  // On /our-work the viewer owns the arrow keys; Escape goes back to the grid.
  useEffect(() => {
    if (compact || mode !== "viewer" || fullOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTypingTarget(e.target)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        backToGrid();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [compact, mode, fullOpen, next, prev, backToGrid]);

  // On the homepage, arrow keys work only while focus is inside the gallery.
  const handleCompactKeyDown = (e: React.KeyboardEvent) => {
    if (!compact || fullOpen || isTypingTarget(e.target)) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  if (!current) return null;

  const Heading = compact ? "h2" : "h1";
  const headingId = compact ? "home-work-heading" : "our-work-heading";

  return (
    <section
      aria-labelledby={headingId}
      onKeyDown={handleCompactKeyDown}
      className={`mx-auto w-full max-w-[1480px] bg-white font-[Arial,Helvetica,sans-serif] text-primary-blue ${
        compact || mode === "viewer" ? "px-4 pb-[23px] pt-[19px] md:px-10 md:pb-[30px] md:pt-[25px]" : "px-[18px] py-[25px] md:px-[42px] md:py-9"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Heading
          id={headingId}
          className={`m-0 font-bold ${
            compact || mode === "viewer"
              ? "text-[29px] tracking-[-1.4px] md:text-[42px] md:tracking-normal"
              : "text-[34px] tracking-[-1.4px] md:text-[54px] md:tracking-[-2.8px]"
          }`}
        >
          Our work
        </Heading>
        {compact ? (
          <Link href="/our-work" className={textLink}>
            View grid <span aria-hidden="true">⊞</span>
          </Link>
        ) : mode === "viewer" ? (
          <button type="button" onClick={backToGrid} className={textLink}>
            View grid <span aria-hidden="true">⊞</span>
          </button>
        ) : (
          <span className="text-sm md:text-lg">{total} photos</span>
        )}
      </div>

      {!compact && <GalleryFilters value={filter} onChange={changeFilter} />}

      {mode === "grid" ? (
        <GalleryGrid photos={photos} onOpen={openViewer} tileRefs={tileRefs} />
      ) : (
        <div
          ref={viewerRef}
          tabIndex={-1}
          aria-label="Photo viewer"
          role="group"
          className="scroll-mt-24 focus:outline-none"
        >
          <p className="sr-only">
            Swipe across a photo, use the arrow keys, or choose a thumbnail. Select a photo to see the full frame.
          </p>
          <PhotoRail
            photos={photos}
            index={index}
            onIndexChange={setIndex}
            onOpenFull={openFull}
            compact={compact}
          />
          <PhotoCaption
            photo={current}
            index={index}
            total={total}
            onPrev={prev}
            onNext={next}
            compact={compact}
          />
          <PhotoThumbs
            photos={photos}
            index={index}
            onSelect={setIndex}
            className={compact ? "hidden md:flex" : ""}
          />
          {!compact && <QuoteLink className="mt-5 block w-full md:hidden" />}
        </div>
      )}

      {fullOpen && (
        <FullPhotoDialog
          photos={photos}
          index={index}
          onPrev={prev}
          onNext={next}
          onClose={closeFull}
        />
      )}
    </section>
  );
}
