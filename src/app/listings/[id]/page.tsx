import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/breadcrumb";
import { getListing, listings } from "@/lib/mock-data";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return listings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const listing = getListing(id);
  return { title: listing?.title ?? "Listing not found", description: listing?.description };
}

export default async function ListingPage({ params }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  const listing = getListing(id);
  if (!listing) notFound();

  return (
    <div className="space-y-6">
    <Breadcrumb
      items={[
        { label: "Home", href: "/" },
        { label: listing.category.name, href: `/categories/${listing.category.slug}` },
        { label: listing.title },
      ]}
    />
    <article className="grid gap-8 md:grid-cols-2">
      <div className="flex aspect-square items-center justify-center rounded-xl bg-muted text-7xl" aria-hidden>
        📦
      </div>
      <div className="space-y-4">
        <div className="flex gap-2">
          <Badge>{listing.category.name}</Badge>
          <Badge>{CONDITION_LABELS[listing.condition]}</Badge>
        </div>
        <h1 className="text-3xl font-bold">{listing.title}</h1>
        <p className="text-3xl font-extrabold text-primary">{formatPrice(listing.price)}</p>
        <p className="text-muted-foreground">{listing.description}</p>
        <Link href="/listings" className="text-sm underline">
          ← Back to all listings
        </Link>
      </div>
    </article>
    </div>
  );
}