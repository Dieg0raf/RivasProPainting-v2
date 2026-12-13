import Image from "next/image";
import AboutIntro from "./AboutIntro";
import AboutFacts from "./AboutFacts";
import AboutCta from "./AboutCta";

export default function AboutSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1480px] px-[18px] pb-12 pt-7 sm:px-[42px] sm:pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] xl:gap-x-[72px] lg:pb-20 lg:pt-16">
      <AboutIntro />

      <div className="relative -mx-[18px] mt-7 h-[clamp(240px,72vw,560px)] sm:mx-0 sm:mt-9 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-auto lg:min-h-[560px]">
        <Image
          src="/images/portfolio/crew-kitchen.jpg"
          alt="Two painters from the crew working in a kitchen with the cabinets and counters covered"
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-[60%_50%] lg:object-[94%_50%] xl:object-[72%_50%]"
        />
      </div>

      <div className="mt-8 sm:mt-10 lg:col-start-1 lg:row-start-2">
        <p className="max-w-[640px] text-base leading-[1.6] text-[#31435b] sm:text-lg">
          Enrique Rafael started painting in 1985 with a few basic tools and
          spent the next three decades learning the trade. In 2015, Enrique
          founded Rivas Pro Painting to serve more homeowners across the Bay
          Area.
        </p>
        <AboutFacts />
        <AboutCta />
      </div>
    </section>
  );
}
