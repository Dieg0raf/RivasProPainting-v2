import QuoteCta from "./QuoteCta";

export default function CityAnswer({
  city,
  region,
}: {
  city: string;
  region?: string;
}) {
  return (
    <div
      className="mt-[10px] mb-[18px] text-[15px] leading-[1.45] text-primary-blue md:text-base"
      aria-live="polite"
    >
      <b className="block text-lg md:text-[21px]">We serve {city}.</b>
      {region && <span className="text-[#495e73]">{region}</span>}
      <QuoteCta className="mt-3 w-full" />
    </div>
  );
}
