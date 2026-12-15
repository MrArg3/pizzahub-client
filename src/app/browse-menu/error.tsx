"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BrowseMenuError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <section className="browse-menu-error" role="alert">
      <h2>We couldn&apos;t load the menu.</h2>
      <p>The PizzaHub API may be unavailable. Please try again.</p>
      <Button type="button" onClick={reset}>
        <RotateCcw aria-hidden="true" />
        Try again
      </Button>
    </section>
  );
}
