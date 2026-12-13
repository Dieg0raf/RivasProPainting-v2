export type PhotoCategory = "Interior" | "Exterior";

export interface Photo {
  id: string;
  src: string;
  title: string;
  category: PhotoCategory;
}

export const FILTERS = ["All photos", "Interior", "Exterior"] as const;
export type PhotoFilter = (typeof FILTERS)[number];

const CDN = "https://d1dqghctggt69w.cloudfront.net";

/** The six photos shown first everywhere, and the only ones on the homepage. */
export const featuredPhotos: Photo[] = [
  { id: "ext-2", title: "Bay window", category: "Exterior" },
  { id: "int-1", title: "Ceiling beams", category: "Interior" },
  { id: "ext-3-new", title: "Entryway trim", category: "Exterior" },
  { id: "int-3", title: "Dining room", category: "Interior" },
  { id: "ext-1", title: "Front facade", category: "Exterior" },
  { id: "crew-kitchen", title: "Kitchen prep", category: "Interior" },
].map((p) => ({
  ...p,
  category: p.category as PhotoCategory,
  src: `/images/portfolio/${p.id}.jpg`,
}));

const interiorFiles = [
  "int-1", "int-2", "int-3", "int-4", "int-5", "int-6", "int-7", "int-8",
  "int-9", "int-10", "int-11", "int-12", "int-14", "int-15-min",
  "int-16-min", "int-17-min", "int-18-min", "int-19-min", "int-20-min",
  "int-21-min", "int-22-min", "int-23-min", "int-24-min", "int-25-min",
  "int-26-min", "int-27-min", "int-28-min", "int-29-min", "int-30-min",
];

const exteriorFiles = [
  "ext-1", "ext-2", "ext-3-new", "ext-4-new", "ext-5", "exit-6", "ext-6",
  "exit-7",
];

const featuredIds = new Set(featuredPhotos.map((p) => p.id));

function catalog(
  files: string[],
  category: PhotoCategory,
  folder: string
): Photo[] {
  return files
    .filter((file) => !featuredIds.has(file)) // already shown from /images/portfolio
    .map((file, i) => ({
      id: `${folder}/${file}`,
      src: `${CDN}/${folder}/${file}.jpg`,
      title: `${category} project ${i + 1}`,
      category,
    }));
}

/** Full catalog for /our-work: featured six first, then the rest. */
export const allPhotos: Photo[] = [
  ...featuredPhotos,
  ...catalog(exteriorFiles, "Exterior", "exterior-images"),
  ...catalog(interiorFiles, "Interior", "interior-images"),
];

export function filterPhotos(photos: Photo[], filter: PhotoFilter): Photo[] {
  return filter === "All photos"
    ? photos
    : photos.filter((p) => p.category === filter);
}
