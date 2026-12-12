import Link from "next/link";

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">YOUR NEIGHBORHOOD, EXTRA CHEESY</p>

          <h1 className="hero-title">
            Good pizza.
            <br />
            <span>Good people.</span>
            <br />
            Right on time.
          </h1>

          <p className="hero-description">
            Find the little local pizzerias making the big, beautiful pies
            <br />
            worth staying in for.
          </p>

          <div className="hero-actions">
            <Link className="hero-primary" href="/browse-menu">
              Explore the menu
              <span aria-hidden="true">→</span>
            </Link>
            <span className="hero-secondary">
              <strong>Own a pizzeria?</strong>
              <Link href="/partner">Partner with us</Link>
            </span>
          </div>

          <div className="hero-rating">
            <div className="rating-avatars" aria-label="Pizza Hub community">
              <span>A</span>
              <span>H</span>
              <span>J</span>
              <span>+</span>
            </div>
            <div className="rating-copy">
              <div className="rating-stars" aria-label="4.9 out of 5 stars">
                <span>★★★★★</span>
                <strong>4.9</strong>
              </div>
              <p>Loved by 12,000+ pizza people</p>
            </div>
          </div>
        </div>

        <div className="hero-fresh-card">
          <span className="fresh-icon" aria-hidden="true">♨</span>
          <div>
            <strong>Fresh from the oven</strong>
            <p>Local favorites near you</p>
          </div>
        </div>
      </div>
    </section>
  );
}
