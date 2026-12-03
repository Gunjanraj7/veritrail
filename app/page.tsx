import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";

// Placeholder: Phase 5 replaces this with the full case study.
export default function CaseStudyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <p className="type-eyebrow text-muted">UX case study · in progress</p>
      <h1 className="mt-4 type-h1 text-balance sm:type-display">Veritrail</h1>
      <p className="mt-6 type-body-lg text-muted">
        A tool that helps lab scientists submit records, QA reviewers approve
        them with an electronic signature, and auditors trace every change,
        designed so that what changed, who changed it, and why is obvious at a
        glance.
      </p>
      <Link
        href="/app"
        className={buttonStyles({ size: "lg", className: "mt-10" })}
      >
        Try the prototype
        <ArrowRight aria-hidden="true" />
      </Link>
      <p className="mt-16 border-t border-line pt-6 type-body-sm text-muted">
        Veritrail is fictional. It isn’t affiliated with any company, and every
        person and record in it is invented.
      </p>
    </main>
  );
}
