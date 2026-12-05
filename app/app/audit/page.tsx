import type { Metadata } from "next";
import { Suspense } from "react";

import { AuditScreen } from "@/components/prototype/audit/audit-screen";
import { DemoLoading } from "@/components/prototype/prototype-main";

export const metadata: Metadata = {
  title: "Audit trail",
};

// Filters live in the query string, read in the browser: hence Suspense.
export default function AuditPage() {
  return (
    <Suspense fallback={<DemoLoading />}>
      <AuditScreen />
    </Suspense>
  );
}
