
import { HeroSection } from "@/components/hero-section";
import { HeroBenefits } from "@/components/hero-benefits";
import { PizzaSteps } from "@/components/pizza-steps";
import { NeighborhoodCta } from "@/components/neighborhood-cta";

export default function Home() {
  return (
    <main className="page-content">
      <HeroSection />
      <HeroBenefits />
      <PizzaSteps />
      <NeighborhoodCta />
    </main>
  );
}
