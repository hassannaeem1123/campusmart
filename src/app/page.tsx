import { ListingCard } from "@/components/listing-card";
import { ListingBrowser } from "@/components/listing-browser";
import { MyProfile } from "@/components/my-profile";
import { listings } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">CampusMart</h1>
      <ListingBrowser listings={listings} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>

      <div className="mt-8">
        <MyProfile
          name="Muhammad Hassan"
          department="Computer Science"
          email="f2023266441@umt.edu.pk"
          bio="Buying and Selling Tech."
        />
      </div>
    </main>
  );
}
