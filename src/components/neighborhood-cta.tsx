import Link from "next/link";

export function NeighborhoodCta() {
  return (
    <section className="neighborhood-cta">
      <div className="neighborhood-cta-inner">
        <div>
          <p>GOOD PIZZA IS BETTER TOGETHER</p>
          <h2>
            Bring your neighborhood
            <br />
            to the table.
          </h2>
          <span>Find a local favorite or share what you make with the block.</span>
        </div>

        <div className="neighborhood-actions">
          <Link className="neighborhood-primary" href="/browse-menu">
            I&apos;m hungry
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="neighborhood-secondary" href="/partner">
            I&apos;m a pizzeria
          </Link>
        </div>
      </div>
    </section>
  );
}
