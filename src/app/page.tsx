import { ListingBrowser } from "@/components/listing-browser";
import { MyProfile } from "@/components/my-profile";
import { listings } from "@/lib/mock-data";
import { NewsletterForm } from "@/components/newsletter-form";
import { StudyTip } from "@/components/study-tip";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">CampusMart</h1>
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <StudyTip />
      <ListingBrowser listings={listings} />

      <div className="mt-8">
        <MyProfile
          name="Muhammad Hassan"
          department="Computer Science"
          email="f2023266441@umt.edu.pk"
          bio="Buying and Selling Tech."
        />
      </div>

      <footer className="mt-8 border-t pt-6">
        <p className="mb-2 font-semibold">Get weekly deals</p>
        <NewsletterForm />
      </footer>
    </main>
  );
}