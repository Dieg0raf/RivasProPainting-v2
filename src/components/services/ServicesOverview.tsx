import Link from "next/link";
import ServiceOffering, { ServiceOfferingProps } from "./ServiceOffering";

const offerings: ServiceOfferingProps[] = [
  {
    title: "Interior painting",
    description:
      "Cabinets, drywall and plaster repair, trim, baseboards, crown molding and wallpaper.",
    image: "/images/portfolio/int-3.jpg",
    imageAlt: "Painted dining room interior",
    photosLabel: "View interior photos",
    photosHref: "/our-work?category=interior",
  },
  {
    title: "Exterior painting",
    description:
      "Staining, varnishing, stucco painting and repair, siding repair and power washing.",
    image: "/images/portfolio/ext-2.jpg",
    imageAlt: "Painted exterior with a bay window",
    photosLabel: "View exterior photos",
    photosHref: "/our-work?category=exterior",
  },
];

export default function ServicesOverview() {
  return (
    <section className="mx-auto w-full max-w-[1480px] px-[18px] py-[25px] sm:px-[42px] sm:py-9">
      <h1 className="text-[37px] font-bold tracking-[-1.7px] sm:text-[54px] sm:tracking-[-2.8px]">
        Painting services
      </h1>
      <div className="my-[30px] grid grid-cols-1 gap-6 sm:grid-cols-2">
        {offerings.map((offering) => (
          <ServiceOffering key={offering.title} {...offering} />
        ))}
      </div>
      <Link href="/quote" className="btn-quote">
        Get a free quote
      </Link>
    </section>
  );
}
