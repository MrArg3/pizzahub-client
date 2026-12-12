export function HeroBenefits() {
  const benefits = [
    {
      label: "Made fresh, always",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "Local shops, real flavor",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 21s7-6.7 7-12A7 7 0 1 0 5 9c0 5.3 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="9" r="2.3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      ),
    },
    {
      label: "At your door, fast",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18.5" cy="17.5" r="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7.5 17.5h2.8l2.4-6H9l-1.8-3H3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m12.7 11.5 2.1 6h1.7M14.5 9h3l2 3.5h-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "Good food does good",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.8 5.8c-2.1-2.1-5.5-1.1-6.8.8-1.3-1.9-4.7-2.9-6.8-.8-2.2 2.2-1.5 5.4.7 7.6l6.1 5.3 6.1-5.3c2.2-2.2 2.9-5.4.7-7.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <section className="hero-benefits" aria-label="Pizza Hub benefits">
      {benefits.map((benefit) => (
        <div className="hero-benefit" key={benefit.label}>
          <span className="hero-benefit-icon">{benefit.icon}</span>
          <strong>{benefit.label}</strong>
        </div>
      ))}
    </section>
  );
}
