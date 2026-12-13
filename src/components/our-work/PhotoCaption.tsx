import { Photo } from "./photos";

interface PhotoCaptionProps {
  photo: Photo;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  compact?: boolean;
}

const pagerButton =
  "py-1 font-semibold hover:underline hover:underline-offset-4 disabled:opacity-40";

export default function PhotoCaption({
  photo,
  index,
  total,
  onPrev,
  onNext,
  compact = false,
}: PhotoCaptionProps) {
  return (
    <div
      className={`mt-4 flex items-center justify-between gap-[10px] text-sm md:gap-5 md:text-[17px] ${
        compact ? "mb-0" : "mb-4"
      }`}
    >
      <p aria-live="polite" aria-atomic="true" className="mr-auto flex min-w-0 items-baseline gap-[10px] md:gap-5">
        <b className="truncate text-base tracking-[-.4px] md:text-[23px] md:tracking-[-.7px]">
          {photo.title}
        </b>
        <span className="whitespace-nowrap text-[#526178]">
          <span className="sr-only">Photo </span>
          {index + 1} / {total}
        </span>
      </p>
      <div className="flex shrink-0 gap-4">
        <button type="button" onClick={onPrev} disabled={total < 2} className={pagerButton}>
          Previous
        </button>
        <button type="button" onClick={onNext} disabled={total < 2} className={pagerButton}>
          Next
        </button>
      </div>
    </div>
  );
}
