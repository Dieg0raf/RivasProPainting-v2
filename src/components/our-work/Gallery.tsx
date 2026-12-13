"use client";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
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
  const [index, setIndex] = useState(0);
  const [fullOpen, setFullOpen] = useState(false);

  const previews = useRef(new Map<string, string>());
  const sectionRef = useRef<HTMLElement>(null);
  const shownId = useRef<string | undefined>(undefined);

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

  const openFull = (i: number, preview?: string) => {
    if (preview) previews.current.set(photos[i].id, preview);
    setIndex(i);
    setFullOpen(true);
  };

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

  // The grid closes back onto the tile that opened the dialog (the default),
  // leaving the page scroll untouched. The homepage rail follows the dialog's
  // paging, so there focus goes to the rail's current photo, which is in view.
  const returnFocus = useCallback(
    (opener: HTMLElement | SVGElement) => {
      if (!compact) return opener;
      const id = shownId.current;
      const tile = id
        ? sectionRef.current?.querySelector<HTMLElement>(`[data-photo-id="${CSS.escape(id)}"]`)
        : null;
      return tile ?? opener;
    },
    [compact]
  );

  if (!current) return null;
  shownId.current = current.id;

  const Heading = compact ? "h2" : "h1";
  const headingId = compact ? "home-work-heading" : "our-work-heading";

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      onKeyDown={handleCompactKeyDown}
      className={`mx-auto w-full max-w-[1480px] bg-white font-[Arial,Helvetica,sans-serif] text-primary-blue ${
        compact ? "px-4 pb-[23px] pt-[19px] md:px-10 md:pb-[30px] md:pt-[25px]" : "px-[18px] py-[25px] md:px-[42px] md:py-9"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <Heading
          id={headingId}
          className={`m-0 font-bold ${
            compact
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
        ) : (
          <span className="text-sm md:text-lg">{total} photos</span>
        )}
      </div>

      {!compact && <GalleryFilters value={filter} onChange={changeFilter} />}

      {!compact ? (
        <>
          <GalleryGrid photos={photos} onOpen={openFull} />
          <QuoteLink className="mt-5 block w-full md:hidden" />
        </>
      ) : (
        <div aria-label="Photo viewer" role="group">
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
            className="hidden md:flex"
          />
        </div>
      )}

      {fullOpen && (
        <FullPhotoDialog
          photos={photos}
          index={index}
          onPrev={prev}
          onNext={next}
          preview={previews.current.get(current.id)}
          onClose={closeFull}
          returnFocus={returnFocus}
        />
      )}
    </section>
  );
}
