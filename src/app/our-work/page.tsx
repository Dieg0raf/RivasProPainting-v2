import type { Metadata } from "next";
import Gallery from "@/components/our-work/Gallery";

export const metadata: Metadata = {
  title: "Our Work | Rivas Pro Painting",
  description:
    "Interior and exterior painting projects by Rivas Pro Painting across the Bay Area.",
};

export default async function OurWork({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const initialFilter = category === "interior" ? "Interior"
    : category === "exterior" ? "Exterior" : "All photos";

  return (
    <div className="bg-white">
      <Gallery key={initialFilter} initialFilter={initialFilter} />
    </div>
  );
}
