import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";
import type { Listing } from "@/lib/mock-data";

export type ListingCardData = Pick<
  Listing,
  "id" | "title" | "price" | "condition" | "imageUrl" | "featured" | "category"
>;

export function ListingCard({ listing }: { listing: ListingCardData }) {
  return (
    <Card className="group overflow-hidden py-0 transition hover:shadow-md">
      <Link href={`/listings/${listing.id}`} className="block">
        <div className="relative flex aspect-[4/3] items-center justify-center bg-muted text-4xl">
          <span aria-hidden>📦</span>
          {listing.featured && (
            <Badge className="absolute left-2 top-2 bg-amber-400 text-black">Featured</Badge>
          )}
        </div>
        <div className="space-y-1 p-4">
          <h3 className="line-clamp-1 font-semibold">{listing.title}</h3>
          <p className="text-lg font-bold text-primary">{formatPrice(listing.price)}</p>
          <p className="text-xs text-muted-foreground">
            {listing.category.name} · {CONDITION_LABELS[listing.condition]}
          </p>
        </div>
      </Link>
    </Card>
  );
}

export function ListingGrid({ listings }: { listings: ListingCardData[] }) {
  if (listings.length === 0)
    return <p className="py-12 text-center text-muted-foreground">No listings found.</p>;
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}