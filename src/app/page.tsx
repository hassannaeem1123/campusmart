import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ListingGrid } from "@/components/listing-card";
import { categories, listings } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featured = [...listings]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 4);

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Buy &amp; sell on campus
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-indigo-100">
          Textbooks, calculators, furniture and more — from students, for students.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/listings"
            className={cn(buttonVariants({ size: "lg" }), "bg-white text-indigo-700 hover:bg-indigo-50")}
          >
            Browse listings
          </Link>
          <Link
            href="/listings/new"
            className={cn(buttonVariants({ size: "lg" }), "bg-indigo-900 text-white hover:bg-indigo-950")}
          >
            Sell an item
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Categories</h2>
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/categories/${c.slug}`}
                className="block rounded-full border border-border px-4 py-1.5 text-sm hover:bg-muted"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Featured &amp; latest</h2>
        <ListingGrid listings={featured} />
      </section>
    </div>
  );
}