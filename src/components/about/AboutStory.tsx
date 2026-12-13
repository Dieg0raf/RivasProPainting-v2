import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="flex flex-col bg-[#f5f3ed] md:grid md:grid-cols-[40%_1fr]">
      <div className="relative h-[220px] md:h-auto md:min-h-[380px]">
        <Image
          src="/images/portfolio/crew-kitchen.jpg"
          alt="The crew painting a kitchen with cabinets and counters covered"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[50%_41%] md:object-[66%_center]"
        />
      </div>
      <div className="px-5 pb-[30px] pt-[26px] md:px-10 md:py-11">
        <p className="eyebrow">Our history</p>
        <h2 className="mb-4 mt-[13px] text-[31px] font-bold tracking-[-1.4px] md:text-[42px] md:tracking-[-2px]">
          Decades of painting experience
        </h2>
        <p className="text-base leading-[1.55] text-[#31435b] md:text-lg">
          Enrique Rafael started painting in 1985 with a few basic tools and
          spent the next three decades learning the trade. In 2015, Enrique
          founded Rivas Pro Painting to serve more homeowners across the Bay
          Area.
        </p>
      </div>
    </section>
  );
}
