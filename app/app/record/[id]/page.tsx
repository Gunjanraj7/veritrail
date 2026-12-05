import type { Metadata } from "next";

import { RecordScreen } from "@/components/prototype/record/record-screen";
import { seedRecordIds } from "@/lib/seed";

// Pre-build a page for each seeded record. Records live in the browser, so the
// page itself is only a shell; any other ID still renders, as "not found".
export function generateStaticParams() {
  return seedRecordIds.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/app/record/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: id };
}

export default async function RecordPage({
  params,
}: PageProps<"/app/record/[id]">) {
  const { id } = await params;
  // Keyed, so moving between records starts each one fresh.
  return <RecordScreen key={id} recordId={id} />;
}
