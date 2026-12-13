import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";

export default function AboutCta() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-x-[22px] gap-y-4 sm:mt-11">
      <Link href="/quote" className="btn-quote">
        Get a free quote
      </Link>
      <a href={PHONE_HREF} className="py-2 font-bold hover:underline hover:underline-offset-4">
        Call {PHONE_DISPLAY}
      </a>
    </div>
  );
}
