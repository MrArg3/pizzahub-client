import Link from "next/link";
import { ArrowLeft, Pizza } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <span className="not-found-icon" aria-hidden="true">
          <Pizza />
        </span>
        <p className="not-found-eyebrow">404 · Page not found</p>
        <h1 id="not-found-title">
          This slice has <em>gone missing.</em>
        </h1>
        <p>
          The page you requested does not exist or may have moved. Head back to
          the menu and find your next favorite.
        </p>
        <Link href="/browse-menu">
          <ArrowLeft aria-hidden="true" />
          Back to browse menu
        </Link>
      </section>
    </main>
  );
}
