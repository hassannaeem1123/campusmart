"use client";
import { createContext, use, useEffect, useReducer } from "react";
import type { Listing } from "@/lib/mock-data";

type State = { items: Listing[]; hydrated: boolean };
type Action =
  | { type: "toggle"; listing: Listing }
  | { type: "clear" }
  | { type: "hydrate"; items: Listing[] };

function savedReducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggle": {
      const exists = state.items.some((i) => i.id === action.listing.id);
      return {
        ...state,
        items: exists
          ? state.items.filter((i) => i.id !== action.listing.id)
          : [...state.items, action.listing],
      };
    }
    case "clear":
      return { ...state, items: [] };
    case "hydrate":
      return { items: action.items, hydrated: true };
  }
}

type SavedItemsContextValue = {
  items: Listing[];
  hydrated: boolean;
  isSaved: (id: string) => boolean;
  toggle: (listing: Listing) => void;
  clear: () => void;
};

const SavedItemsContext = createContext<SavedItemsContextValue | null>(null);
const STORAGE_KEY = "campusmart:saved";

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, { items: [], hydrated: false });

  // Load once, on the client
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    dispatch({ type: "hydrate", items: raw ? (JSON.parse(raw) as Listing[]) : [] });
  }, []);

  // Save only after loading, so the empty first state never overwrites saved data
  useEffect(() => {
    if (state.hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state]);

  const value: SavedItemsContextValue = {
    items: state.items,
    hydrated: state.hydrated,
    isSaved: (id) => state.items.some((i) => i.id === id),
    toggle: (listing) => dispatch({ type: "toggle", listing }),
    clear: () => dispatch({ type: "clear" }),
  };
  return <SavedItemsContext value={value}>{children}</SavedItemsContext>;
}

export function useSavedItems() {
  const ctx = use(SavedItemsContext);
  if (!ctx) throw new Error("useSavedItems must be used inside <SavedItemsProvider>");
  return ctx;
}