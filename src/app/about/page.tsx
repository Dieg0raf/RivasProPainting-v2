import type { Metadata } from "next";
import AboutSection from "@/components/about/About";

export const metadata: Metadata = {
  title: "About | Rivas Pro Painting Inc.",
  description:
    "Rivas Pro Painting Inc. is an Antioch-based painting company serving the East Bay and Bay Area since 2015.",
};

export default function About() {
  return <AboutSection />;
}
