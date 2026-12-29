"use client";
import { useState } from "react";
import { ListingCard, type ListingCardData } from "@/components/listing-card";
import { categories, type Condition } from "@/lib/mock-data";
import { CONDITION_LABELS } from "@/lib/utils";

export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [condition, setCondition] = useState<Condition>("GOOD");
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [drafts, setDrafts] = useState<ListingCardData[]>([]);

  const preview: ListingCardData = {
    id: "preview",
    title: title || "Your item title",
    price,
    condition,
    imageUrl: null,
    featured: false,
    category: categories.find((c) => c.id === categoryId) ?? categories[0],
  };

  function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!title.trim() || price <= 0) return;
    setDrafts((d) => [...d, { ...preview, id: crypto.randomUUID() }]);
    setTitle("");
    setPrice(0);
  }

  const field = "w-full rounded-md border px-3 py-2";

  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            Title
            <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>
          <label className="block">
            Price (Rs)
            <input className={field} type="number" min={1} value={price || ""} onChange={(e) => setPrice(Number(e.target.value))} required />
          </label>
          <label className="block">
            Condition
            <select className={field} value={condition} onChange={(e) => setCondition(e.target.value as Condition)}>
              {Object.entries(CONDITION_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            Category
            <select className={field} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-white">
            Save draft
          </button>
        </form>
        <div>
          <h2 className="mb-2 font-semibold">Preview</h2>
          <ListingCard listing={preview} />
        </div>
      </div>

      {drafts.length > 0 && (
        <section>
          <h2 className="mb-2 font-semibold">Drafts</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {drafts.map((d) => (
              <ListingCard key={d.id} listing={d} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}