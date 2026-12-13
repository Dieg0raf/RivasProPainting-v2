import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";

export default function QuoteSuccess() {
  return (
    <div role="status" className="px-5 py-20 md:px-[42px] md:py-[120px]">
      <small className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2px] md:text-sm">
        <span className="inline-block h-1 w-8 bg-primary-red" aria-hidden="true" />
        Quote request
      </small>
      <h2 className="mt-4 text-[37px] font-bold tracking-[-1.7px] md:text-[54px] md:tracking-[-2.8px]">
        Thanks for reaching out.
      </h2>
      <p className="mb-[22px] mt-[14px] text-lg leading-normal">
        We received your request. If you have questions, call{" "}
        <a href={PHONE_HREF} className="font-semibold hover:underline">
          {PHONE_DISPLAY}
        </a>
        .
      </p>
      <Link
        href="/"
        className="inline-block rounded bg-primary-red px-[22px] py-[17px] font-semibold text-white transition-colors hover:bg-[#bc2233]"
      >
        Back to home
      </Link>
    </div>
  );
}
