import {
  CircleAlert,
  CircleCheck,
  CircleDashed,
  Clock,
  type LucideIcon,
} from "lucide-react";

import type { RecordStatus } from "@/lib/types";

import { Badge, type BadgeTone } from "./badge";

/**
 * How each record status is shown. Never colour alone: every status has its
 * own icon shape and a text label, so it reads in greyscale and for
 * colour-blind users too.
 */
export const recordStatusMeta: Record<
  RecordStatus,
  { label: string; tone: BadgeTone; icon: LucideIcon }
> = {
  draft: { label: "Draft", tone: "neutral", icon: CircleDashed },
  "awaiting-review": { label: "Awaiting review", tone: "warning", icon: Clock },
  "changes-requested": {
    label: "Changes requested",
    tone: "danger",
    icon: CircleAlert,
  },
  approved: { label: "Approved", tone: "success", icon: CircleCheck },
};

export function StatusBadge({
  status,
  className,
}: {
  status: RecordStatus;
  className?: string;
}) {
  const { label, tone, icon } = recordStatusMeta[status];
  return (
    <Badge tone={tone} icon={icon} className={className}>
      {label}
    </Badge>
  );
}
