import Link from "next/link";

export default function QuoteLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/quote"
      className={`inline-block rounded bg-primary-red px-[22px] py-[17px] text-center font-bold text-white hover:bg-[#bc2233] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${className}`}
    >
      Get a free quote
    </Link>
  );
}
