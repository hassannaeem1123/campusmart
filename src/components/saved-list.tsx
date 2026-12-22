"use client";
import { useEffect, useRef, useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { useSavedItems } from "@/components/saved-items-provider";
import type { Listing } from "@/lib/mock-data";

export function SavedList() {
  const { items, hydrated, isSaved, toggle } = useSavedItems();
  const [removed, setRemoved] = useState<Listing | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function stopTimer() {
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  // Clear the timer on unmount
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function remove(listing: Listing) {
    toggle(listing);
    setRemoved(listing);
    stopTimer();
    timerRef.current = setTimeout(() => setRemoved(null), 5000);
  }

  function undo() {
    if (removed && !isSaved(removed.id)) toggle(removed);
    stopTimer();
    setRemoved(null);
  }

  if (!hydrated) return <p className="text-slate-500">Loading saved items…</p>;

  return (
    <>
      {items.length === 0 ? (
        <p className="text-slate-500">Nothing saved yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((listing) => (
            <div key={listing.id} className="space-y-2">
              <ListingCard listing={listing} />
              <button type="button" onClick={() => remove(listing)} className="text-sm underline">
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
      {removed && (
        <div role="status" className="fixed bottom-4 left-1/2 flex -translate-x-1/2 gap-4 rounded-md bg-slate-900 px-4 py-2 text-sm text-white">
          <span>Removed {removed.title}</span>
          <button type="button" onClick={undo} className="font-semibold underline">Undo</button>
        </div>
      )}
    </>
  );
}