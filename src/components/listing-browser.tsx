"use client";
import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";
import { SearchBox } from "@/components/search-box";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Listing } from "@/lib/mock-data";

export function ListingBrowser({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [category, setCategory] = useLocalStorage("campusmart:category", "All");

  // Derived data: calculated during render, not stored in state
  const categories = ["All", ...new Set(listings.map((l) => l.category.name))];
  const filtered = listings.filter(
    (l) =>
      (category === "All" || l.category.name === category) &&
      l.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <SearchBox value={query} onChange={setQuery} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className="rounded-md border px-3 py-2">
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <SavedCount />
      </div>
      {query !== debouncedQuery && <p className="text-sm text-slate-500">Searching…</p>}
      {filtered.length === 0 && <p className="text-slate-500">No listings match your search.</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((listing) => (
          <div key={listing.id} className="space-y-2">
            <ListingCard listing={listing} />
            <SaveButton listing={listing} />
          </div>
        ))}
      </div>
    </div>
  );
}