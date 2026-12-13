import { useRef } from "react";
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
  const headerRef = useRef<HTMLButtonElement>(null);

  // Opening a region closes the one above it. Keep this header under the
  // pointer while that panel collapses, so it doesn't slide out of view.
  // Any scroll input from the user ends the hold, so it never fights them.
  const toggle = () => {
    const header = headerRef.current;
    onToggle();
    if (!header) return;
    const start = header.getBoundingClientRect().top;
    const until = performance.now() + 300;
    const userInput = ["wheel", "touchstart", "keydown", "pointerdown"];
    let held = true;
    const release = () => {
      held = false;
      userInput.forEach((type) => window.removeEventListener(type, release));
    };
    userInput.forEach((type) =>
      window.addEventListener(type, release, { passive: true })
    );
    const hold = () => {
      if (!held) return;
      const drift = header.getBoundingClientRect().top - start;
      if (Math.abs(drift) >= 1) window.scrollBy({ top: drift, behavior: "instant" });
      if (performance.now() < until) return requestAnimationFrame(hold);
      release();
      // If the collapse outlasted the hold, make sure the header ends up on screen.
      const { top, bottom } = header.getBoundingClientRect();
      if (top < 0 || bottom > window.innerHeight) {
        header.scrollIntoView({ block: "nearest" });
      }
    };
    requestAnimationFrame(hold);
  };
  return (
    <div className="border-t border-[#dae1e7]">
      <h3>
        <button
          ref={headerRef}
          type="button"
          onClick={toggle}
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
      <div
        id={panelId}
        inert={!open}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        {/* The 4px of padding, cancelled by negative margins, keeps focus rings from being clipped.
            It overlaps the header, so only the list takes pointer events. */}
        <div className="pointer-events-none -mx-1 -mt-1 min-h-0 overflow-hidden px-1 pt-1">
          <ul className="pointer-events-auto flex flex-wrap gap-2 pb-4">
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
        </div>
      </div>
    </div>
  );
}
