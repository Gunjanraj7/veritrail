"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { PrototypeMain } from "@/components/prototype/prototype-main";
import { Button } from "@/components/ui/button";
import { useDemoStore } from "@/lib/store";

/**
 * The prototype's top bar stays up (this boundary sits inside its layout).
 * The likeliest cause of a crash here is saved demo data the code no longer
 * expects, so the way out is a fresh copy, not only a retry.
 */
export default function PrototypeError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const resetDemo = useDemoStore((state) => state.resetDemo);
  // No error service in a frontend-only demo: the console is where it goes.
  useEffect(() => console.error(error), [error]);

  return (
    <PrototypeMain>
      <div className="max-w-2xl">
        <h1 className="type-h2">This screen didn’t load</h1>
        <p className="mt-3 type-body text-muted">
          Something went wrong while showing it. Try again first. If it happens
          again, the demo data saved in this browser may be damaged: resetting
          it restores the starting records.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={retry}>Try again</Button>
          <Button
            variant="secondary"
            onClick={() => {
              resetDemo();
              retry();
            }}
          >
            <RotateCcw aria-hidden="true" />
            Reset demo data and try again
          </Button>
        </div>
      </div>
    </PrototypeMain>
  );
}
