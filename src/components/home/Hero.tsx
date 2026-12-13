import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-blue text-white">
      <div className="relative h-[420px] sm:h-[475px] lg:h-[560px]">
        <Image
          src="/images/portfolio/crew-window.jpg"
          alt="Rivas Pro Painting crew painting around a window"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_center] sm:object-center"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="hero-copy absolute inset-0 mx-auto flex max-w-[1480px] flex-col justify-end px-5 pb-8 sm:justify-center sm:px-11 sm:pb-0">
        <p className="eyebrow">Rivas Pro Painting Inc. · Bay Area</p>
        <h1 className="mb-[27px] mt-5 text-[49px] font-bold leading-[0.97] tracking-[-3px] sm:mb-[38px] sm:mt-7 sm:text-[72px] lg:text-[85px] lg:tracking-[-5px]">
          East Bay
          <br />
          painters at
          <br />
          work.
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-4 sm:gap-x-[22px]">
          <Link href="/quote" className="btn-quote">
            Get a free quote
          </Link>
          <Link
            href="/our-work"
            className="border-b border-white pb-1 text-[15px] font-semibold sm:text-lg"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
