import { TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { specStatus } from "@/lib/records";
import type { RecordFields } from "@/lib/types";

/** "Out of spec" with an icon, or nothing when the result is within spec. */
export function SpecFlag({ fields }: { fields: RecordFields }) {
  if (specStatus(fields) !== "out-of-spec") return null;
  return (
    <Badge tone="warning" icon={TriangleAlert}>
      Out of spec
    </Badge>
  );
}
