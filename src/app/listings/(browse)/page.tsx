import type { Metadata } from "next";
import { ListingGrid } from "@/components/listing-card";
import { listings } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Browse listings" };

export default function ListingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Browse listings</h1>
      <ListingGrid listings={listings} />
    </div>
  );
}