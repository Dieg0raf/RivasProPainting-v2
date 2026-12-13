import { FILTERS, PhotoFilter } from "./photos";

interface GalleryFiltersProps {
  value: PhotoFilter;
  onChange: (filter: PhotoFilter) => void;
}

export default function GalleryFilters({ value, onChange }: GalleryFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter photos"
      className="mb-3 mt-2 flex gap-[21px] border-b border-[#ccd3dc] md:mb-6 md:mt-[15px] md:gap-7"
    >
      {FILTERS.map((filter) => {
        const on = filter === value;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(filter)}
            className={`-mb-px border-b-4 py-[13px] text-[15px] font-semibold md:text-lg ${
              on ? "border-primary-red" : "border-transparent hover:underline hover:underline-offset-4"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
