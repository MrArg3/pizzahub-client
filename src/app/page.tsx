
import { Suspense } from "react";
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
      <Suspense fallback={<NeighborhoodFavoritesSkeleton />}>
        <NeighborhoodFavorites />
      </Suspense>
      <PizzaSteps />
      <NeighborhoodCta />
    </main>
  );
}

function NeighborhoodFavoritesSkeleton() {
  return (
    <section className="neighborhood-favorites" aria-label="Loading menu items">
      <div className="neighborhood-favorites-inner">
        <div className="neighborhood-favorites-header">
          <div>
            <p className="neighborhood-favorites-eyebrow">
              The neighborhood favorites
            </p>
            <h2>
              Really good things
              <br />
              are happening <em>near you.</em>
            </h2>
          </div>
        </div>
        <div className="neighborhood-favorites-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="favorite-pizza-card" key={index}>
              <div className="favorite-pizza-image" />
              <div className="favorite-pizza-content">
                <div className="favorite-pizza-title">
                  <h3>Loading menu item...</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
