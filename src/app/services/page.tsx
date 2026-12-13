import type { Metadata } from "next";
import ServicesOverview from "@/components/services/ServicesOverview";

export const metadata: Metadata = {
  title: "Painting services | Rivas Pro Painting Inc.",
  description:
    "Interior and exterior painting across the East Bay and Bay Area: cabinets, drywall repair, trim, staining, stucco and more.",
};

export default function ServicesPage() {
  return <ServicesOverview />;
}
