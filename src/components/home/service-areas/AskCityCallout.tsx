import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";

export default function AskCityCallout() {
  return (
    <div className="mb-4 border-l-[3px] border-primary-red bg-[#eff4f9] px-4 py-[14px] text-[15px] leading-normal text-primary-blue md:text-base">
      <b className="block text-[17px] md:text-lg">
        Don&rsquo;t see your city? Just ask.
      </b>
      <p className="mt-1 text-[#31435b]">
        We paint homes across the whole Bay Area, including communities not
        listed here.
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
        <a
          href={PHONE_HREF}
          className="text-[#b82336] underline-offset-4 hover:underline"
        >
          Call {PHONE_DISPLAY}
        </a>
        <Link
          href="/quote"
          className="text-[#b82336] underline-offset-4 hover:underline"
        >
          Request a free quote
        </Link>
      </div>
    </div>
  );
}
