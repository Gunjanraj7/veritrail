import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The <main> landmark and page width shared by every prototype screen. */
export function PrototypeMain({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <main
      id="main"
      className={cn("mx-auto w-full max-w-6xl px-6 py-10", className)}
    >
      {children}
    </main>
  );
}

/**
 * Shown until saved demo data loads in the browser: the server can't read
 * localStorage, so this is also what the server renders.
 */
export function DemoLoading() {
  return (
    <PrototypeMain>
      <p role="status" className="type-body-sm text-muted">
        Loading demo data…
      </p>
    </PrototypeMain>
  );
}
