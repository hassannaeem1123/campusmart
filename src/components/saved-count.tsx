"use client";
import Link from "next/link";
import { useSavedItems } from "@/components/saved-items-provider";
import { formatPrice } from "@/lib/mock-data";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, i) => sum + i.price, 0);
  return (
    <p className="text-sm">
      ❤️ {items.length} saved · {formatPrice(total)}{" "}
      {items.length > 0 && (
        <button type="button" onClick={clear} className="underline">clear</button>
      )}{" "}
      <Link href="/saved" className="underline">View saved</Link>
    </p>
  );
}