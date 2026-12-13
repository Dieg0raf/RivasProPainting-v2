import { allCities, regions } from "./areaData";
import ServiceAreasExplorer from "./ServiceAreasExplorer";

export default function ServiceAreasPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-[18px] py-6 text-primary-blue md:px-[42px] md:pb-8 md:pt-10">
      <h1 className="mb-3 text-[34px] font-bold leading-[1.06] tracking-[-1.5px] md:text-[49px] md:tracking-[-2.8px]">
        Painting across the Bay&nbsp;Area
      </h1>
      <p className="mb-5 text-base leading-normal text-[#495e73] md:mb-7 md:text-xl">
        Based in Antioch, we serve the entire East Bay and the rest of the Bay
        Area: {allCities.length} cities and communities across {regions.length}{" "}
        regions.
      </p>
      <ServiceAreasExplorer />
    </section>
  );
}
