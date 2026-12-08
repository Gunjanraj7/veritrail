import type { Metadata } from "next";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-col items-start px-6 py-24 sm:py-32"
    >
      <h1 className="type-h1">Page not found</h1>
      <p className="mt-4 type-body-lg text-muted">
        There’s nothing at this address. The link may have a typo, or the page
        may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonStyles()}>
          Read the case study
        </Link>
        <Link href="/app" className={buttonStyles({ variant: "secondary" })}>
          Open the prototype
        </Link>
      </div>
    </main>
  );
}
