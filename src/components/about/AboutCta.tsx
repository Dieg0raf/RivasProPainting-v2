import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";

export default function AboutCta() {
  return (
    <section className="mx-auto flex w-full max-w-[1480px] flex-wrap items-center gap-x-[22px] gap-y-4 px-[18px] pb-12 sm:px-[42px]">
      <Link href="/quote" className="btn-quote">
        Get a free quote
      </Link>
      <a href={PHONE_HREF} className="font-bold hover:underline hover:underline-offset-4">
        Call {PHONE_DISPLAY}
      </a>
    </section>
  );
}
