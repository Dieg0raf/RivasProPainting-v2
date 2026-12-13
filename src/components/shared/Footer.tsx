import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/components/header/utils";

const Footer = () => {
  return (
    <footer className="mt-auto bg-primary-blue text-white">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-1 px-4 py-[18px] text-xs font-bold sm:gap-3 sm:px-10 sm:py-[22px] sm:text-[15px]">
        <Link href="/about" className="py-2 hover:underline hover:underline-offset-4">About Rivas Pro Painting Inc.</Link>
        <span className="hidden font-normal opacity-80 md:inline">
          Antioch · Serving the Bay Area / Se habla español
        </span>
        <a href={PHONE_HREF} className="py-2 hover:underline hover:underline-offset-4">
          {PHONE_DISPLAY}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
