import type { Metadata } from "next";
import ServiceAreasPage from "@/components/home/service-areas/ServiceAreasPage";

export const metadata: Metadata = {
  title: "Service Areas | Rivas Pro Painting",
  description:
    "Based in the East Bay, Rivas Pro Painting serves the entire Bay Area. Find your city or ask about yours.",
};

export default function ServiceAreas() {
  return <ServiceAreasPage />;
}
