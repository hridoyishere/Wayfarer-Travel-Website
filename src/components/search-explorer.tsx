"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { DestinationCard } from "@/components/destination-card";
import type { Destination } from "@/types/travel";

export function SearchExplorer({
  destinations,
  loadError,
}: {
  destinations: Destination[];
  loadError: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All trips");
  const categories = [
    "All trips",
    ...Array.from(
      new Set(destinations.map((destination) => destination.category)),
    ),
  ];
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return destinations.filter((destination) => {
      const matchesCategory =
        category === "All trips" || destination.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${destination.name} ${destination.region} ${destination.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, destinations, query]);

  return (
    <div className="search-page">
      <section className="search-intro">
        <div className="container">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>
            Find your <em>somewhere.</em>
          </h1>
          <p>Good places. Good people. A little more wonder in every day.</p>
          <label className="search-box">
            <Search size={20} />
            <input
              aria-label="Search destinations"
              placeholder="Where do you want to go?"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                className="clear-search"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </label>
        </div>
      </section>
      <section className="container search-results-section">
        <div className="search-results-heading">
          <div>
            <span className="eyebrow">
              <SlidersHorizontal size={13} /> MAKE IT YOURS
            </span>
            <h2>
              {results.length} thoughtful{" "}
              {results.length === 1 ? "journey" : "journeys"}
            </h2>
          </div>
          <div className="category-filters" aria-label="Filter by travel type">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "filter-chip active" : "filter-chip"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {loadError ? (
          <div className="empty-results" role="alert">
            <h3>Journeys are unavailable</h3>
            <p>Please try again in a moment.</p>
          </div>
        ) : results.length ? (
          <div className="destination-grid search-grid">
            {results.map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <Search size={28} />
            <h3>No trips found just yet</h3>
            <p>Try a different place or travel style.</p>
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                setCategory("All trips");
              }}
            >
              Clear filters <X size={15} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
