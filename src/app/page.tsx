
import { HeroSection } from "@/components/hero-section";
import { HeroBenefits } from "@/components/hero-benefits";
import { NeighborhoodFavorites } from "@/components/neighborhood-favorites";
import { PizzaSteps } from "@/components/pizza-steps";
import { NeighborhoodCta } from "@/components/neighborhood-cta";

export default function Home() {
  return (
    <main className="page-content">
      <HeroSection />
      <HeroBenefits />
      <NeighborhoodFavorites />
      <PizzaSteps />
      <NeighborhoodCta />
    </main>
  );
}
