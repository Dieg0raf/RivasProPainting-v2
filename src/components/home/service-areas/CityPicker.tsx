import { sortedCityNames } from "./areaData";

export default function CityPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (city: string) => void;
}) {
  return (
    <label className="block font-semibold text-primary-blue">
      Find your city
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-[9px] mb-[14px] block h-[51px] w-full cursor-pointer rounded border border-[#a3b1c1] bg-white px-3 text-[17px] font-normal text-primary-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue lg:mb-[18px]"
      >
        <option value="">Select a city or community</option>
        {sortedCityNames.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
