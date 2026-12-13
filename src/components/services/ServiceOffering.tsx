import Image from "next/image";
import Link from "next/link";

export interface ServiceOfferingProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  photosLabel: string;
  photosHref: string;
}

export default function ServiceOffering({
  title,
  description,
  image,
  imageAlt,
  photosLabel,
  photosHref,
}: ServiceOfferingProps) {
  return (
    <article className="border-t border-[#ced5dc] pt-[15px]">
      <div className="relative h-[165px] overflow-hidden rounded-[5px] sm:h-[235px] lg:h-[300px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <h2 className="mt-[15px] text-[25px] font-bold tracking-[-0.7px]">{title}</h2>
      <p className="my-2 text-[17px] leading-normal text-[#46576e]">{description}</p>
      <Link
        href={photosHref}
        className="inline-block border-b-2 border-primary-red py-2 font-semibold"
      >
        {photosLabel}
      </Link>
    </article>
  );
}
