export function PizzaSteps() {
  const steps = [
    {
      number: "01",
      title: "Find your pie",
      description: "Explore neighborhood favorites and discover your next go-to.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Make it yours",
      description: "Choose your favorite, add a note, and pick a delivery date.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 7.5h14v12H5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 5.5h8M8 10.5l4 3 4-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Stay in. Feast.",
      description: "Your local pizza pros handle the rest. Napkins are on you.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      ),
    },
  ];

  return (
    <section className="pizza-steps">
      <div className="pizza-steps-inner">
        <p className="pizza-steps-eyebrow">THREE STEPS TO VERY HAPPY</p>
        <h2>
          Pizza night, <span>sorted.</span>
        </h2>

        <div className="pizza-step-grid">
          {steps.map((step) => (
            <article className="pizza-step" key={step.number}>
              <div className="pizza-step-head">
                <span className="pizza-step-icon">{step.icon}</span>
                <span className="pizza-step-number">{step.number}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
