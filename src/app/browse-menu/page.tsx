import { Suspense } from "react";
import { connection } from "next/server";
import {
  BrowseMenuClient,
  type BrowseMenuItem,
} from "@/components/browse-menu-client";
import { Skeleton } from "@/components/ui/skeleton";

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

      <Suspense fallback={<BrowseMenuSkeleton />}>
        <BrowseMenuResults />
      </Suspense>
    </main>
  );
}

async function BrowseMenuResults() {
  await connection();

  const serverUrl =
    process.env.PIZZAHUB_SERVER_URL || "http://localhost:7000";
  const response = await fetch(`${serverUrl}/api/menu-items`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load approved menu items.");
  }

  const items = (await response.json()) as BrowseMenuItem[];
  return <BrowseMenuClient items={items} />;
}

function BrowseMenuSkeleton() {
  return (
    <section className="browse-menu-section browse-menu-skeleton">
      <div className="browse-menu-controls">
        <Skeleton className="browse-skeleton-control" />
        <Skeleton className="browse-skeleton-control" />
        <Skeleton className="browse-skeleton-control" />
      </div>
      <div className="browse-category-skeleton">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="browse-skeleton-chip" />
        ))}
      </div>
      <div className="browse-menu-heading-row">
        <Skeleton className="browse-skeleton-heading" />
        <Skeleton className="browse-skeleton-caption" />
      </div>
      <div className="browse-menu-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="favorite-pizza-card browse-menu-card-skeleton" key={index}>
            <Skeleton className="browse-skeleton-image" />
            <div className="favorite-pizza-content">
              <Skeleton className="browse-skeleton-title" />
              <Skeleton className="browse-skeleton-line" />
              <Skeleton className="browse-skeleton-line short" />
              <Skeleton className="browse-skeleton-vendor" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
