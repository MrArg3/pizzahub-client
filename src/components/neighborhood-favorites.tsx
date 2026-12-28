"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BrowseMenuItem } from "@/lib/menu-item";
import { FavoriteCardDetails } from "@/components/favorite-card-details";

export function NeighborhoodFavorites() {
  const [items, setItems] = useState<BrowseMenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    fetch("/api/menu-items", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load browse menu items.");
        }
        const data = (await response.json()) as BrowseMenuItem[];
        setItems(
          data
            .filter((item) => item.id && item.name)
            .slice(0, 6),
        );
      })
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="neighborhood-favorites" aria-labelledby="favorites-title">
      <div className="neighborhood-favorites-inner">
        <div className="neighborhood-favorites-header">
          <div>
            <p className="neighborhood-favorites-eyebrow">
              The neighborhood favorites
            </p>
            <h2 id="favorites-title">
              Really good things
              <br />
              are happening <em>near you.</em>
            </h2>
          </div>

          <Link className="neighborhood-favorites-link" href="/browse-menu">
            See the whole menu
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {loading ? (
          <p className="neighborhood-favorites-error">
            Loading neighborhood favorites...
          </p>
        ) : loadError ? (
          <p className="neighborhood-favorites-error" role="alert">
            Unable to load browse menu items.
          </p>
        ) : items.length ? (
          <div className="neighborhood-favorites-grid">
            {items.map((item) => (
              <article className="favorite-pizza-card" key={item.id}>
                <div className="favorite-pizza-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl || "/file.svg"}
                    alt={item.name}
                  />
                  <span className="favorite-pizza-heart" aria-hidden="true">
                    ♡
                  </span>
                  <span className="favorite-pizza-category">
                    {item.category || "Local favorite"}
                  </span>
                </div>

                <div className="favorite-pizza-content">
                  <div className="favorite-pizza-title">
                    <h3>{item.name}</h3>
                    <strong>${Number(item.price).toFixed(2)}</strong>
                  </div>

                  <div className="favorite-pizza-vendor">
                    <span>
                      {(item.vendorName || "P").charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <strong>{item.vendorName || "Local pizzeria"}</strong>
                      <small>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M12 21s7-6.7 7-12A7 7 0 1 0 5 9c0 5.3 7 12 7 12Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                          <circle
                            cx="12"
                            cy="9"
                            r="2.3"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                        </svg>
                        {item.location || "Neighborhood favorite"}
                      </small>
                    </div>
                    <b>{item.featured ? "★ Featured" : "Local favorite"}</b>
                  </div>

                  <FavoriteCardDetails item={item} />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="neighborhood-favorites-error">
            No browse menu items are available yet.
          </p>
        )}
      </div>
    </section>
  );
}
