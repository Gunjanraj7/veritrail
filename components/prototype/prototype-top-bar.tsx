"use client";

import { ClipboardCheck, FlaskConical, ScrollText } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  SegmentedControl,
  type SegmentedOption,
} from "@/components/ui/segmented-control";
import { people, personaByRole, roleLabels, roles } from "@/lib/people";
import { useDemoStore } from "@/lib/store";
import type { Role } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";

import { ResetDemoDialog } from "./reset-demo-dialog";

const roleIcons = {
  scientist: FlaskConical,
  reviewer: ClipboardCheck,
  auditor: ScrollText,
} as const;

const roleOptions: SegmentedOption<Role>[] = roles.map((role) => ({
  value: role,
  label: roleLabels[role],
  icon: roleIcons[role],
}));

/**
 * The prototype's top bar. "View as" stands in for logging in, so anyone can
 * try all three flows in a minute.
 */
export function PrototypeTopBar() {
  const hydrated = useHydrated();
  const role = useDemoStore((state) => state.role);
  const setRole = useDemoStore((state) => state.setRole);
  const persona = people[personaByRole[role]];

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-sm type-h4 transition-colors hover:text-accent"
          >
            Veritrail<span className="sr-only">: back to the case study</span>
          </Link>
          <Badge tone="accent">Prototype</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:ml-auto">
          {/* Nothing is selected until the saved role loads, rather than
              showing Reviewer and then jumping to the saved choice. */}
          <SegmentedControl
            label="View as"
            options={roleOptions}
            value={hydrated ? role : undefined}
            onValueChange={setRole}
            disabled={!hydrated}
          />
          {/* Polite live region: switching role also says who you now are. */}
          <p aria-live="polite" className="min-w-48 type-body-sm text-muted">
            {hydrated && (
              <>
                <span className="font-medium text-ink">{persona.fullName}</span>
                {" · "}
                {persona.title}
              </>
            )}
          </p>
          <ResetDemoDialog disabled={!hydrated} />
        </div>
      </div>
    </header>
  );
}
