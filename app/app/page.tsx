import type { Metadata } from "next";

import { DemoDataPreview } from "@/components/prototype/demo-data-preview";

export const metadata: Metadata = {
  title: "Prototype",
};

// Temporary: a preview of the seeded data until the prototype screens land.
export default function PrototypePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <p className="type-eyebrow text-muted">Prototype · data preview</p>
      <h1 className="mt-3 type-h2">Demo data</h1>
      <p className="mt-3 max-w-2xl type-body text-muted">
        The seeded records and audit trail the prototype runs on. The review
        queue, record and audit screens come next. Try switching “View as” or
        resetting the data: changes are saved in this browser.
      </p>
      <DemoDataPreview className="mt-10" />
    </main>
  );
}
