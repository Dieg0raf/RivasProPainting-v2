import type { Metadata } from "next";
import AboutSection from "@/components/about/About";

export const metadata: Metadata = {
  title: "About | Rivas Pro Painting Inc.",
  description:
    "Rivas Pro Painting Inc. is a painting company based in the East Bay, serving the entire Bay Area since 2015.",
};

export default function About() {
  return <AboutSection />;
}
