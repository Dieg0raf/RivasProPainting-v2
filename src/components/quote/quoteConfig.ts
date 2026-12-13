import { z } from "zod";
import { SERVICES, formSchema } from "@/components/shared/utils";

export type QuoteFormValues = z.infer<typeof formSchema>;

export const STEP_ONE_FIELDS = ["services"] as const;
export const INTRO_IMAGE = "/images/portfolio/crew-window.jpg";

export const FEATURED_SERVICES: { id: string; image: string }[] = [
  {
    id: "interior_painting",
    image: "/images/portfolio/int-3.jpg",
  },
  {
    id: "exterior_painting",
    image: "/images/portfolio/ext-2.jpg",
  },
  {
    id: "cabinet_painting",
    image: "/images/portfolio/crew-kitchen.jpg",
  },
];

const featuredIds = new Set(FEATURED_SERVICES.map((s) => s.id));

export const serviceLabel = (id: string) =>
  SERVICES.find((s) => s.id === id)?.label ?? id;

export const MORE_SERVICES = (["Interior", "Exterior"] as const).map(
  (category) => ({
    category,
    services: SERVICES.filter(
      (s) => s.category === category && !featuredIds.has(s.id)
    ),
  })
);
