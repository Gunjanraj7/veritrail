import {
  ClipboardCheck,
  FlaskConical,
  ScrollText,
  type LucideIcon,
} from "lucide-react";

import type { Role } from "@/lib/types";

/** One icon per role, shared by the prototype's role switcher and the case study. */
export const roleIcons: Record<Role, LucideIcon> = {
  scientist: FlaskConical,
  reviewer: ClipboardCheck,
  auditor: ScrollText,
};
