import Link from "next/link";

export default function ListingNotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-2xl font-bold">This listing was sold or removed.</h1>
      <Link href="/listings" className="underline">
        Browse listings
      </Link>
    </div>
  );
}