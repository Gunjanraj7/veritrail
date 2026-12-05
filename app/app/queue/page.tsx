import type { Metadata } from "next";
import { Suspense } from "react";

import { DemoLoading } from "@/components/prototype/prototype-main";
import { QueueScreen } from "@/components/prototype/queue/queue-screen";

export const metadata: Metadata = {
  title: "My queue",
};

// The screen reads the URL's query string (?submitted=…), which Next can only
// do in the browser for a pre-built page, so it sits inside Suspense.
export default function QueuePage() {
  return (
    <Suspense fallback={<DemoLoading />}>
      <QueueScreen />
    </Suspense>
  );
}
