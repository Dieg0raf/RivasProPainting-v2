import { regions } from "./areaData";
import RegionGroup from "./RegionGroup";

export default function RegionDirectory({
  openRegion,
  selectedCity,
  onToggleRegion,
  onSelectCity,
  className = "",
}: {
  openRegion: number;
  selectedCity: string;
  onToggleRegion: (index: number) => void;
  onSelectCity: (city: string) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="sr-only">Browse by region</h2>
      {regions.map((region, i) => (
        <RegionGroup
          key={region.name}
          id={`region-${i}`}
          region={region}
          open={openRegion === i}
          selectedCity={selectedCity}
          onToggle={() => onToggleRegion(i)}
          onSelectCity={onSelectCity}
        />
      ))}
    </div>
  );
}
