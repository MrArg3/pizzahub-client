import Link from "next/link";
import { connection } from "next/server";
import type { BrowseMenuItem } from "@/components/browse-menu-client";

export async function NeighborhoodFavorites() {
  await connection();

  let items: BrowseMenuItem[] = [];
  let loadError = false;

  try {
    const serverUrl =
      process.env.PIZZAHUB_SERVER_URL || "http://localhost:7000";
    const response = await fetch(`${serverUrl}/api/menu-items`, {
      cache: "no-store",
    });

    if (!response.ok) {
      loadError = true;
    } else {
      items = ((await response.json()) as BrowseMenuItem[])
        .filter((item) => item.id && item.name)
        .slice(0, 6);
    }
  } catch {
    loadError = true;
  }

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

        {loadError ? (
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

                  <Link className="favorite-pizza-details" href="/browse-menu">
                    View details
                    <span aria-hidden="true">→</span>
                  </Link>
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
