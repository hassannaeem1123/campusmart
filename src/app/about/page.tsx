import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">About CampusMart</h1>
      <p>CampusMart is a marketplace where university students buy and sell second-hand items.</p>
    </article>
  );
}