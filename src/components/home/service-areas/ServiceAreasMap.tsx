"use client";

import dynamic from "next/dynamic";
import { allCities, featuredCities, HOME_BASE } from "./areaData";

const LeafletMap = dynamic(() => import("../LeafLetMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-[#cde6f2]" />,
});

export default function ServiceAreasMap({
  selectedCity,
  onSelectCity,
  onReset,
  className = "",
}: {
  selectedCity: string;
  onSelectCity: (city: string) => void;
  onReset: () => void;
  className?: string;
}) {
  return (
    <div
      className={`relative isolate h-[340px] overflow-hidden rounded-[10px] bg-[#cde6f2] shadow-[inset_0_0_0_1px_rgba(5,31,69,0.1)] sm:h-[440px] lg:h-[560px] ${className}`}
    >
      <LeafletMap
        cities={allCities}
        selectedCity={selectedCity}
        highlightedCity={HOME_BASE}
        featuredCities={featuredCities}
        onSelectCity={onSelectCity}
        ariaLabel="Map of the Bay Area cities we serve"
        className="relative z-0 h-full w-full"
      />
      {selectedCity && (
        <button
          type="button"
          onClick={onReset}
          className="absolute left-[9px] top-[9px] z-[500] rounded-[5px] bg-white px-[9px] py-[9px] text-xs font-semibold text-primary-blue shadow-[0_1px_6px_rgba(5,31,69,0.13)] underline-offset-4 hover:underline md:left-[14px] md:top-[14px] md:px-[15px] md:py-[11px] md:text-sm"
        >
          Bay Area overview
        </button>
      )}
    </div>
  );
}
