import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prototype",
};

// Placeholder: Phase 4 replaces this with the interactive prototype.
export default function PrototypePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        Prototype · coming in Phase 4
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Interactive prototype
      </h1>
      <p className="mt-4 text-lg text-muted">
        The review queue, record detail with a change diff, e-signature and
        audit trail will live here. Switch between Scientist, Reviewer and
        Auditor to try every flow.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to the case study
      </Link>
    </main>
  );
}
