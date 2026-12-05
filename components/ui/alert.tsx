import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type AlertTone = "info" | "success" | "warning" | "danger";

const tones: Record<
  AlertTone,
  { box: string; icon: string; Icon: LucideIcon }
> = {
  info: { box: "bg-accent-subtle", icon: "text-accent", Icon: Info },
  success: {
    box: "bg-success-subtle",
    icon: "text-success",
    Icon: CircleCheck,
  },
  warning: {
    box: "bg-warning-subtle",
    icon: "text-warning",
    Icon: TriangleAlert,
  },
  danger: { box: "bg-danger-subtle", icon: "text-danger", Icon: CircleAlert },
};

type AlertProps = Omit<ComponentProps<"div">, "title"> & {
  tone?: AlertTone;
  title?: ReactNode;
  /** Optional controls on the right, such as a dismiss button. */
  action?: ReactNode;
};

/**
 * A banner for messages about the page: each tone has its own icon, and the
 * text stays ink on a pale tint, so the meaning never rests on colour.
 * Banners that appear after an action should be given role="status" (polite)
 * or role="alert" (urgent) by the caller; a banner present on page load
 * shouldn't announce itself.
 */
export function Alert({
  tone = "info",
  title,
  action,
  className,
  children,
  ...props
}: AlertProps) {
  const { box, icon, Icon } = tones[tone];
  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg px-4 py-3 type-body-sm text-ink ring-1 ring-current/10 ring-inset",
        box,
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", icon)} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && <p className="font-medium">{title}</p>}
        {children}
      </div>
      {action && <div className="shrink-0 self-start">{action}</div>}
    </div>
  );
}
