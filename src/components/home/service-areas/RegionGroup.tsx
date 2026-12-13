import type { ServiceRegion } from "./areaData";

export default function RegionGroup({
  id,
  region,
  open,
  selectedCity,
  onToggle,
  onSelectCity,
}: {
  id: string;
  region: ServiceRegion;
  open: boolean;
  selectedCity: string;
  onToggle: () => void;
  onSelectCity: (city: string) => void;
}) {
  const panelId = `${id}-cities`;
  return (
    <div className="border-t border-[#dae1e7]">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-3 py-4 text-left text-base font-semibold text-primary-blue underline-offset-4 hover:underline md:text-[17px]"
        >
          <span>{region.name}</span>
          <span className="flex shrink-0 items-center gap-3">
            <span className="text-sm font-medium text-[#54657a]">
              {region.cities.length} cities
            </span>
            <span aria-hidden="true" className="w-3 text-center text-[#bd2637]">
              {open ? "−" : "+"}
            </span>
          </span>
        </button>
      </h3>
      {open && (
        <ul id={panelId} className="flex flex-wrap gap-2 pb-4">
          {region.cities.map(({ name }) => {
            const chosen = name === selectedCity;
            return (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => onSelectCity(name)}
                  aria-pressed={chosen}
                  className={`min-h-11 rounded border px-[11px] py-[9px] text-[15px] font-medium transition-colors lg:min-h-0 ${
                    chosen
                      ? "border-primary-blue bg-primary-blue text-white"
                      : "border-[#ccd6df] bg-white text-primary-blue hover:border-primary-blue"
                  }`}
                >
                  {name}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
