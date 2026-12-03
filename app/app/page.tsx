import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Prototype",
};

// Placeholder: Phase 4 replaces this with the interactive prototype.
export default function PrototypePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <p className="type-eyebrow text-muted">Prototype · coming in Phase 4</p>
      <h1 className="mt-4 type-h2">Interactive prototype</h1>
      <p className="mt-4 type-body-lg text-muted">
        The review queue, record detail with a change diff, e-signature and
        audit trail will live here. Switch between Scientist, Reviewer and
        Auditor to try every flow.
      </p>
      <TextLink
        href="/"
        className="mt-10 inline-flex items-center gap-2 type-body-sm"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to the case study
      </TextLink>
    </main>
  );
}
