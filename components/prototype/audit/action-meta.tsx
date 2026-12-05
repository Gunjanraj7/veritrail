import {
  CircleAlert,
  CircleCheck,
  FilePlus,
  Send,
  type LucideIcon,
} from "lucide-react";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { auditActionNames } from "@/lib/audit";
import type { AuditAction } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Icons and tones per audit action. "Changes requested" and "approved" reuse
 * the status icons, so the timeline and the status badges speak one language.
 */
export const auditActionMeta: Record<
  AuditAction,
  { icon: LucideIcon; tone: BadgeTone }
> = {
  created: { icon: FilePlus, tone: "neutral" },
  submitted: { icon: Send, tone: "accent" },
  "changes-requested": { icon: CircleAlert, tone: "danger" },
  approved: { icon: CircleCheck, tone: "success" },
};

const dotTones: Record<BadgeTone, string> = {
  neutral: "bg-neutral-subtle text-neutral",
  accent: "bg-accent-subtle text-accent",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
};

/** The action as a badge: icon and text. For tables. */
export function ActionBadge({ action }: { action: AuditAction }) {
  const { icon, tone } = auditActionMeta[action];
  return (
    <Badge tone={tone} icon={icon}>
      {auditActionNames[action]}
    </Badge>
  );
}

/** The action's icon in a tinted circle: the marker on the timeline's line. */
export function ActionDot({
  action,
  className,
}: {
  action: AuditAction;
  className?: string;
}) {
  const { icon: Icon, tone } = auditActionMeta[action];
  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full ring-4 ring-surface",
        dotTones[tone],
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
    </span>
  );
}
