"use client";

import { useCallback, useState } from "react";
import { regionIndexOf, regions } from "./areaData";
import AskCityCallout from "./AskCityCallout";
import CityAnswer from "./CityAnswer";
import CityPicker from "./CityPicker";
import RegionDirectory from "./RegionDirectory";
import ServiceAreasMap from "./ServiceAreasMap";

export default function ServiceAreasExplorer() {
  const [city, setCity] = useState("");
  const [openRegion, setOpenRegion] = useState(-1);

  const selectCity = useCallback((name: string) => {
    setCity(name);
    setOpenRegion(name ? regionIndexOf(name) : -1);
  }, []);

  const toggleRegion = useCallback(
    (i: number) => setOpenRegion((current) => (current === i ? -1 : i)),
    []
  );

  const regionName = city ? regions[regionIndexOf(city)]?.name : undefined;

  return (
    // Phone: picker, answer and callout, then the map, then the regions.
    // Desktop: a 350px chooser column beside a sticky map.
    <div className="flex flex-col lg:grid lg:grid-cols-[350px_1fr] lg:items-start lg:gap-[34px]">
      <div className="contents lg:block">
        <CityPicker value={city} onChange={selectCity} />
        {city && <CityAnswer city={city} region={regionName} />}
        <AskCityCallout />
        <RegionDirectory
          className="order-2 mt-[18px] lg:order-none lg:mt-0"
          openRegion={openRegion}
          selectedCity={city}
          onToggleRegion={toggleRegion}
          onSelectCity={selectCity}
        />
      </div>
      <ServiceAreasMap
        className="order-1 lg:order-none lg:sticky lg:top-24"
        selectedCity={city}
        onSelectCity={selectCity}
        onReset={() => selectCity("")}
      />
    </div>
  );
}
