"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function CaseStudyError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  // No error service in a frontend-only demo: the console is where it goes.
  useEffect(() => console.error(error), [error]);

  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-col items-start px-6 py-24 sm:py-32"
    >
      <h1 className="type-h1">This page didn’t load</h1>
      <p className="mt-4 type-body-lg text-muted">
        Something went wrong while showing it. Trying again usually fixes it.
      </p>
      <Button className="mt-8" onClick={retry}>
        Try again
      </Button>
    </main>
  );
}
