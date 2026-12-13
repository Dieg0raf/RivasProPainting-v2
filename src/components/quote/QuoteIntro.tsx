import Image from "next/image";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";
import { INTRO_IMAGE } from "./quoteConfig";

export default function QuoteIntro() {
  return (
    <div className="relative overflow-hidden bg-primary-blue px-[18px] py-5 text-white md:min-h-[640px] md:p-0">
      <Image
        src={INTRO_IMAGE}
        alt="Rivas Pro Painting crew painting a window frame"
        fill
        priority
        sizes="36vw"
        className="hidden object-cover object-[62%_center] md:block"
      />
      <div className="md:absolute md:inset-0 md:flex md:flex-col md:justify-end md:bg-gradient-to-b md:from-transparent md:from-10% md:to-[#051f45f7] md:to-90% md:p-[34px]">
        <h1 className="text-[26px] font-bold leading-[1.01] tracking-[-1px] md:text-[47px] md:tracking-[-2px]">
          Get a free quote
        </h1>
        <p className="mb-[22px] mt-[14px] hidden text-[17px] leading-normal md:block">
          Prefer to talk?
          <br />
          Mon–Fri, 8 am–5 pm
          <br />
          Se habla español
        </p>
        <a
          href={PHONE_HREF}
          className="hidden text-2xl font-semibold hover:underline hover:underline-offset-4 md:block"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}
