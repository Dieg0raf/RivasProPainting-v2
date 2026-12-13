import { useState } from "react";
import Image from "next/image";
import { FEATURED_SERVICES, MORE_SERVICES, serviceLabel } from "./quoteConfig";

type Props = {
  selected: string[];
  onToggle: (id: string) => void;
  error?: string;
  onContinue: () => void;
};

const toggleBase =
  "min-w-0 rounded-[7px] border-2 text-left transition-colors hover:border-primary-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red";
const toggleState = (on: boolean) =>
  on
    ? "border-primary-blue bg-primary-blue text-white"
    : "border-[#dde3eb] bg-white text-primary-blue";

function Mark({ on }: { on: boolean }) {
  return (
    <b aria-hidden="true" className="ml-2 shrink-0">
      {on ? "✓" : "+"}
    </b>
  );
}

export default function ServiceStep({
  selected,
  onToggle,
  error,
  onContinue,
}: Props) {
  const isOn = (id: string) => selected.includes(id);

  const otherCount = MORE_SERVICES.flatMap(({ services }) => services)
    .filter(({ id }) => isOn(id)).length;
  const [showMore, setShowMore] = useState(otherCount > 0);

  return (
    <div>
      <h2 className="text-[26px] font-bold tracking-[-1px] md:text-[35px] md:tracking-[-1.5px]">
        What needs painting?
      </h2>
      <p
        id="services-hint"
        className="mb-[21px] mt-[9px] text-[15px] text-[#526178] md:text-base"
      >
        Choose all that apply.
      </p>

      <div
        role="group"
        aria-labelledby="services-hint"
        aria-describedby={error ? "services-error" : undefined}
      >
        <div className="mb-3 grid grid-cols-2 gap-3 md:mb-4 md:gap-4">
          {FEATURED_SERVICES.map(({ id, image }) => {
            const on = isOn(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(id)}
                className={`${toggleBase} ${toggleState(on)} overflow-hidden`}
              >
                <span className="relative block h-[99px] md:h-[108px]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </span>
                <span className="flex justify-between px-2 py-3 text-sm font-semibold md:p-[13px] md:text-base">
                  {id === "cabinet_painting" ? "Cabinets" : serviceLabel(id).replace(/ Painting$/, "")}
                  <Mark on={on} />
                </span>
              </button>
            );
          })}
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls="more-services"
            onClick={() => setShowMore(!showMore)}
            className={`${toggleBase} ${toggleState(otherCount > 0)} overflow-hidden`}
          >
            <span className="relative block h-[99px] md:h-[108px]">
              <Image src="/images/portfolio/int-1.jpg" alt="" fill
                sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </span>
            <span className="flex justify-between px-2 py-3 text-sm font-semibold md:p-[13px] md:text-base">
              Other work{otherCount > 0 && ` (${otherCount})`}
              <b aria-hidden="true">{showMore ? "−" : "+"}</b>
            </span>
          </button>
        </div>

        <div id="more-services" hidden={!showMore}>
          {MORE_SERVICES.map(({ category, services }) => (
            <div key={category} className="mb-3 md:mb-4">
              <h3 className="mb-2 text-sm font-semibold text-[#53627a]">
                More {category.toLowerCase()} services
              </h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {services.map(({ id, label }) => {
                  const on = isOn(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => onToggle(id)}
                      className={`${toggleBase} ${toggleState(on)} flex items-center justify-between px-2 py-3 text-sm font-semibold md:px-[13px] md:text-[15px]`}
                    >
                      {label}
                      <Mark on={on} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p
          id="services-error"
          role="alert"
          className="mb-4 text-[15px] font-semibold text-[#ae1834]"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="w-full rounded bg-primary-red px-4 py-[15px] font-semibold text-white transition-colors hover:bg-[#bc2233] md:px-[22px] md:py-[17px]"
      >
        Continue to contact details
      </button>
    </div>
  );
}
