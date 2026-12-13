import type { Metadata } from "next";
import QuoteRequest from "@/components/quote/QuoteRequest";

export const metadata: Metadata = {
  title: "Get a Free Quote | Rivas Pro Painting",
  description:
    "Request a free painting quote from Rivas Pro Painting. Interior, exterior, cabinets and more across the Bay Area. Se habla español.",
};

export default function QuotePage() {
  return (
    <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col">
      <QuoteRequest />
    </div>
  );
}
