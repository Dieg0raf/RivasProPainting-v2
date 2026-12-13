import Image from "next/image";
import { Photo } from "./photos";

interface GalleryGridProps {
  photos: Photo[];
  onOpen: (index: number) => void;
  tileRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
}

export default function GalleryGrid({ photos, onOpen, tileRefs }: GalleryGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-[18px] md:grid-cols-3 md:gap-x-4 md:gap-y-6">
      {photos.map((photo, i) => (
        <li key={photo.id} className="min-w-0">
          <button
            type="button"
            ref={(el) => {
              tileRefs.current[i] = el;
            }}
            onClick={() => onOpen(i)}
            className="group block w-full text-left"
          >
            <span className="relative block h-[143px] overflow-hidden md:h-[211px]">
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <span className="mt-[11px] block text-sm font-semibold group-hover:underline group-hover:underline-offset-4 md:text-lg">
              {photo.title}
            </span>
            <span className="sr-only">, {photo.category.toLowerCase()}. Open in photo viewer</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
