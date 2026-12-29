"use client"; // Error boundaries must be Client Components
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-4 py-20 text-center">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <Button onClick={() => retry()}>Try again</Button>
    </div>
  );
}