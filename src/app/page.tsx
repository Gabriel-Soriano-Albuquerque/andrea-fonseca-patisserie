import { Hero } from "@/components/home/Hero";
import { MenuHighlights } from "@/components/home/MenuHighlights";
import { CustomCakeCta } from "@/components/home/CustomCakeCta";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Reviews } from "@/components/home/Reviews";
import { SpecialOrders } from "@/components/home/SpecialOrders";

/** Regera a Home no máximo 1 vez por dia (nota e avaliações do Google). */
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuHighlights />
      <CustomCakeCta />
      <AboutTeaser />
      <Reviews />
      <SpecialOrders />
    </>
  );
}
