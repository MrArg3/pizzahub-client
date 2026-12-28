"use client";

import { useMemo, useState } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import { FavoriteCardDetails } from "@/components/favorite-card-details";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export type BrowseMenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  vendorName: string;
  imageUrl: string;
  featured?: boolean;
};

type BrowseMenuClientProps = {
  items: BrowseMenuItem[];
};

export function BrowseMenuClient({ items }: BrowseMenuClientProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All locations");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const locations = useMemo(
    () =>
      Array.from(
        new Set(items.map((item) => item.location).filter(Boolean)),
      ).sort((a, b) => a.localeCompare(b)),
    [items],
  );

  const categories = useMemo(
    () =>
      Array.from(
        new Set(items.map((item) => item.category).filter(Boolean)),
      ).sort((a, b) => a.localeCompare(b)),
    [items],
  );

  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.vendorName.toLowerCase().includes(normalizedQuery);
      const matchesLocation =
        location === "All locations" || item.location === location;
      const matchesCategory =
        category === "All" || item.category === category;

      return matchesQuery && matchesLocation && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }, [category, items, location, query, sort]);

  return (
    <section className="browse-menu-section" aria-label="Approved menu items">
      <div className="browse-menu-controls">
        <div className="browse-menu-search">
          <Search aria-hidden="true" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pizzas, sides, dessert..."
            aria-label="Search menu items"
          />
        </div>

        <div className="browse-menu-select">
          <MapPin aria-hidden="true" />
          <NativeSelect
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            aria-label="Filter by location"
          >
            <NativeSelectOption value="All locations">
              All locations
            </NativeSelectOption>
            {locations.map((itemLocation) => (
              <NativeSelectOption key={itemLocation} value={itemLocation}>
                {itemLocation}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="browse-menu-select browse-menu-sort">
          <Sparkles aria-hidden="true" />
          <NativeSelect
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort menu items"
          >
            <NativeSelectOption value="featured">Featured</NativeSelectOption>
            <NativeSelectOption value="price-low">
              Price: low to high
            </NativeSelectOption>
            <NativeSelectOption value="price-high">
              Price: high to low
            </NativeSelectOption>
          </NativeSelect>
        </div>
      </div>

      <div className="browse-category-list" aria-label="Menu categories">
        <button
          type="button"
          className={category === "All" ? "active" : ""}
          onClick={() => setCategory("All")}
        >
          All
        </button>
        {categories.map((itemCategory) => (
          <button
            type="button"
            key={itemCategory}
            className={category === itemCategory ? "active" : ""}
            onClick={() => setCategory(itemCategory)}
          >
            {itemCategory}
          </button>
        ))}
      </div>

      <div className="browse-menu-heading-row">
        <div>
          <p>FROM YOUR NEIGHBORHOOD</p>
          <h2>{visibleItems.length} delicious finds</h2>
        </div>
        <span>Made by local pizzerias</span>
      </div>

      {visibleItems.length ? (
        <div className="browse-menu-grid">
          {visibleItems.map((item) => (
            <article className="favorite-pizza-card" key={item.id}>
              <div className="favorite-pizza-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.imageUrl || "/file.svg"} alt={item.name} />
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
                <FavoriteCardDetails />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="browse-menu-empty">
          <Search aria-hidden="true" />
          <h3>No pizzas match those filters.</h3>
          <p>Try another location, category, or search term.</p>
        </div>
      )}
    </section>
  );
}
