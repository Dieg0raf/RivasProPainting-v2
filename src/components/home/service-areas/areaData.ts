import areasJson from "@/data/areas.json";

export interface AreaCity {
  name: string;
  lat: number;
  lng: number;
}

export interface ServiceRegion {
  name: string;
  cities: AreaCity[];
}

export const HOME_BASE = "Antioch";

export const regions: ServiceRegion[] = (areasJson as ServiceRegion[]).map(
  (region) => ({
    ...region,
    cities: [...region.cities].sort((a, b) => a.name.localeCompare(b.name)),
  })
);

export const allCities: AreaCity[] = regions.flatMap((r) => r.cities);

export const sortedCityNames: string[] = allCities
  .map((c) => c.name)
  .sort((a, b) => a.localeCompare(b));

/** Cities pinned when the map shows the whole Bay Area. */
export const featuredCities: string[] = [
  "Antioch",
  "Oakland",
  "San Francisco",
  "Santa Rosa",
  "Napa",
  "San Jose",
  "Fairfield",
  "Gilroy",
  "San Rafael",
  "San Mateo",
  "Livermore",
  "Concord",
  "Vallejo",
  "Petaluma",
  "Pacifica",
  "Fremont",
  "Vacaville",
  "Half Moon Bay",
  "Cloverdale",
  "Dixon",
  "Brentwood",
  "Richmond",
  "Palo Alto",
  "Calistoga",
  "San Ramon",
  "Morgan Hill",
];

export const regionIndexOf = (city: string) =>
  regions.findIndex((r) => r.cities.some((c) => c.name === city));
