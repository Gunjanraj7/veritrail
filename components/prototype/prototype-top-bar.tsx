"use client";

import {
  ArrowLeft,
  ClipboardCheck,
  FlaskConical,
  History,
  Inbox,
  ScrollText,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SegmentedControl,
  type SegmentedOption,
} from "@/components/ui/segmented-control";
import { TextLink } from "@/components/ui/text-link";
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

const navItems = [
  { href: "/app/queue", label: "My queue", icon: Inbox, tour: undefined },
  {
    href: "/app/audit",
    label: "Audit trail",
    icon: History,
    tour: "audit-link",
  },
] as const;

/**
 * Two bars on purpose. The thin grey one holds demo controls ("View as"
 * stands in for logging in; Reset restores the data). The white one is the
 * product itself. Keeping them apart shows what's scaffolding and what's
 * the design.
 */
export function PrototypeTopBar() {
  const hydrated = useHydrated();
  const role = useDemoStore((state) => state.role);
  const setRole = useDemoStore((state) => state.setRole);
  const persona = people[personaByRole[role]];
  const pathname = usePathname();

  return (
    <header>
      <div className="border-b border-line bg-surface-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-2">
          <TextLink
            href="/"
            tone="ink"
            className="inline-flex items-center gap-1.5 type-body-sm"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Case study
          </TextLink>
          {/* Nothing is selected until the saved role loads, rather than
              showing Reviewer and then jumping to the saved choice. */}
          <div data-tour="view-as">
            <SegmentedControl
              label="View as"
              options={roleOptions}
              value={hydrated ? role : undefined}
              onValueChange={setRole}
              disabled={!hydrated}
            />
          </div>
          <div data-tour="reset" className="md:ml-auto">
            <ResetDemoDialog disabled={!hydrated} />
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-2 px-6">
          <Link
            href="/app/queue"
            className="rounded-sm py-3 type-h4 transition-colors hover:text-accent"
          >
            Veritrail
          </Link>
          <nav aria-label="Prototype" className="self-stretch">
            <ul className="flex h-full gap-6">
              {navItems.map(({ href, label, icon: Icon, tour }) => {
                // A record page belongs to the queue section, but isn't the queue page itself.
                const isPage = pathname === href;
                const inSection =
                  isPage ||
                  (href === "/app/queue" &&
                    pathname.startsWith("/app/record/"));
                return (
                  <li key={href} className="flex">
                    <Link
                      href={href}
                      data-tour={tour}
                      aria-current={
                        isPage ? "page" : inSection ? "true" : undefined
                      }
                      // Same language as underline tabs: the current item gets a
                      // bar as well as darker text, so it isn't colour alone.
                      // Styled from aria-current, so looks and semantics can't disagree.
                      className="-mb-px inline-flex items-center gap-2 border-b-2 border-transparent pt-1 type-label text-muted transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          {/* Polite live region: switching role also says who you now are. */}
          <p
            aria-live="polite"
            className="flex min-h-8 items-center gap-2 py-3 type-body-sm text-muted md:ml-auto"
          >
            {hydrated && (
              <>
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 items-center justify-center rounded-full bg-accent-subtle text-xs font-semibold text-accent"
                >
                  {initials(persona.fullName)}
                </span>
                <span>
                  <span className="sr-only">Signed in as </span>
                  <span className="font-medium text-ink">
                    {persona.fullName}
                  </span>
                  {" · "}
                  {persona.title}
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </header>
  );
}

function initials(fullName: string): string {
  return fullName
    .split(" ")
    .map((part) => part[0])
    .join("");
}
