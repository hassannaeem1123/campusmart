import Link from "next/link";
import { SavedList } from "@/components/saved-list";

export default function SavedPage() {
  return (
    <div>
      <Link href="/" className="text-sm underline">Back to listings</Link>
      <h1 className="my-4 text-3xl font-bold">Saved items</h1>
      <SavedList />
    </div>
  );
}