import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">We couldn&apos;t find that page or listing.</p>
      <Link href="/listings" className="underline">
        Browse listings
      </Link>
    </div>
  );
}