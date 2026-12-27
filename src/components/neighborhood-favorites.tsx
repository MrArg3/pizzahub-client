import Image from "next/image";
import Link from "next/link";

const favorites = [
  {
    name: "The Margherita",
    price: "$16.00",
    category: "Classic Pizzas",
    vendor: "Bottega Pizzeria",
    location: "Brooklyn, NY",
    avatar: "B",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Hot Honey Pepperoni",
    price: "$21.00",
    category: "Meat Lovers",
    vendor: "Little Oven Co.",
    location: "Manhattan, NY",
    avatar: "L",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Garden Party",
    price: "$19.00",
    category: "Vegetarian Pizzas",
    vendor: "Bottega Pizzeria",
    location: "Queens, NY",
    avatar: "B",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Truffle Mushroom",
    price: "$22.00",
    category: "Chef Specials",
    vendor: "The Corner Slice",
    location: "Bronx, NY",
    avatar: "T",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Spicy Sicilian",
    price: "$20.00",
    category: "Spicy Favorites",
    vendor: "Rosso Pizza",
    location: "Brooklyn, NY",
    avatar: "R",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Pesto Primavera",
    price: "$18.00",
    category: "Vegetarian Pizzas",
    vendor: "Green Table",
    location: "Staten Island, NY",
    avatar: "G",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
  },
] as const;

export function NeighborhoodFavorites() {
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

        <div className="neighborhood-favorites-grid">
          {favorites.map((item) => (
            <article className="favorite-pizza-card" key={item.name}>
              <div className="favorite-pizza-image">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <span className="favorite-pizza-heart" aria-hidden="true">
                  ♡
                </span>
                <span className="favorite-pizza-category">{item.category}</span>
              </div>

              <div className="favorite-pizza-content">
                <div className="favorite-pizza-title">
                  <h3>{item.name}</h3>
                  <strong>{item.price}</strong>
                </div>

                <div className="favorite-pizza-vendor">
                  <span>{item.avatar}</span>
                  <div>
                    <strong>{item.vendor}</strong>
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
                      {item.location}
                    </small>
                  </div>
                  <b aria-label={`${item.rating} out of 5 stars`}>
                    ★ {item.rating}
                  </b>
                </div>

                <Link className="favorite-pizza-details" href="/browse-menu">
                  View details
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
