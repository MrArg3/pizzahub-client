export default function BrowseMenuPage() {
  return (
    <main className="browse-page">
      <section className="browse-hero" aria-labelledby="browse-title">
        <div className="browse-hero-inner">
          <div className="browse-hero-copy">
            <p>MADE AROUND THE CORNER</p>
            <h1 id="browse-title">
              Find your <span>perfect pie.</span>
            </h1>
            <span className="browse-subtitle">
              Good things are baking at an independent pizzeria near you.
            </span>
          </div>

          <div className="browse-pizza-art" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 14-1 1" />
              <path d="m13.75 18.25-1.25 1.42" />
              <path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" />
              <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" />
              <path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />
            </svg>
          </div>
        </div>
      </section>
    </main>
  );
}
