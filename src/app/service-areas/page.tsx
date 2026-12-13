import type { Metadata } from "next";
import ServiceAreasPage from "@/components/home/service-areas/ServiceAreasPage";

export const metadata: Metadata = {
  title: "Service Areas | Rivas Pro Painting",
  description:
    "Based in Antioch, Rivas Pro Painting serves the entire East Bay and the rest of the Bay Area. Find your city or ask about yours.",
};

export default function ServiceAreas() {
  return <ServiceAreasPage />;
}
