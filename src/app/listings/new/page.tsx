import type { Metadata } from "next";
import { SellForm } from "@/components/sell-form";

export const metadata: Metadata = { title: "Sell an item" };

export default function SellPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Sell an item</h1>
      <SellForm />
    </div>
  );
}