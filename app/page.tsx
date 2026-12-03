import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Placeholder: Phase 5 replaces this with the full case study.
export default function CaseStudyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <p className="font-mono text-xs tracking-wide text-muted uppercase">
        UX case study · in progress
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Veritrail
      </h1>
      <p className="mt-6 text-lg text-muted">
        A tool that helps lab scientists submit records, QA reviewers approve
        them with an electronic signature, and auditors trace every change,
        designed so that what changed, who changed it, and why is obvious at a
        glance.
      </p>
      <Link
        href="/app"
        className="mt-10 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-on-accent hover:bg-accent-hover"
      >
        Try the prototype
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
      <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
        Veritrail is fictional. It isn’t affiliated with any company, and every
        person and record in it is invented.
      </p>
    </main>
  );
}
