import { ChevronDown, History, Inbox, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { Avatar } from "@/components/ui/avatar";
import {
  buttonStyles,
  type ButtonVariant,
} from "@/components/ui/button-styles";
import {
  segmentedItemStyles,
  segmentedTrackStyles,
} from "@/components/ui/segmented-styles";
import { tabsListStyles, tabsTriggerStyles } from "@/components/ui/tabs-styles";
import { people } from "@/lib/people";
import type { PersonId } from "@/lib/types";
import { cn } from "@/lib/utils";

/*
 * Static pictures of the prototype's screens, built from the same tokens and
 * component styles, so they can't drift from the real thing. They render on
 * the server and ship no JS.
 *
 * The same markup draws the wireframe: inside data-fidelity="wireframe",
 * regions turn greyscale and content turns into grey bars (see `wire:` in
 * globals.css). Switching back fades colour and text in, region by region
 * from the top (--d), only when motion is welcome; otherwise it's instant.
 */
const morph =
  "motion-safe:transition-[color,background-color,filter] motion-safe:duration-500 motion-safe:ease-out motion-safe:[transition-delay:calc(var(--d,0)*80ms)]";

const heights = {
  // 600 and 720 design px of the 1280px width.
  short: "h-150",
  tall: "h-180",
} as const;

type MockFrameProps = {
  /** What the picture shows, for screen readers: the picture itself is hidden. */
  description: string;
  /** How much of the screen shows; the rest is cropped like a screenshot. */
  height?: keyof typeof heights;
  children: ReactNode;
  /** Layout only. */
  className?: string;
};

/**
 * The window around a mockup. Its width drives the scale (see .mock-screen).
 * The content is inert: it looks like an app, but nothing in it can take
 * focus or clicks, and assistive tech reads the description instead.
 */
export function MockFrame({
  description,
  height = "tall",
  children,
  className,
}: MockFrameProps) {
  return (
    <div
      className={cn(
        "@container overflow-hidden rounded-xl border border-line bg-canvas shadow-lg",
        className,
      )}
    >
      <p className="sr-only">{description}</p>
      <div
        aria-hidden="true"
        inert
        className={cn("mock-screen", heights[height])}
      >
        {children}
      </div>
    </div>
  );
}

type MockRegionProps = {
  /** Order in the fill-in sequence, top to bottom. */
  step: number;
  className?: string;
  children: ReactNode;
};

/** A band of the screen: greyscale in the wireframe. */
export function MockRegion({ step, className, children }: MockRegionProps) {
  return (
    <div
      style={{ "--d": step } as CSSProperties}
      className={cn(morph, "wire:grayscale", className)}
    >
      {children}
    </div>
  );
}

/**
 * Content (names, IDs, values, free text): a grey bar in the wireframe, real
 * text in the final design. Labels, headings and buttons stay words in both,
 * as they do in real wireframes: naming things is a structural decision.
 */
export function MockData({
  className,
  children,
}: {
  /** Typography only, e.g. type-mono or a text colour. */
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        morph,
        "[box-decoration-break:clone] wire:rounded-sm wire:bg-line wire:text-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}

const navItems = [
  { id: "queue", label: "My queue", icon: Inbox },
  { id: "audit", label: "Audit trail", icon: History },
] as const;

/** The prototype's product bar, signed in as `personId`. */
export function MockAppBar({
  active,
  personId,
}: {
  active: (typeof navItems)[number]["id"];
  personId: PersonId;
}) {
  const person = people[personId];
  return (
    <MockRegion
      step={0}
      className="flex items-center gap-10 border-b border-line bg-surface px-16"
    >
      <span className="py-3 type-h4">Veritrail</span>
      <span className="flex gap-6 self-stretch">
        {navItems.map(({ id, label, icon: Icon }) => (
          <span
            key={id}
            className={cn(
              "-mb-px inline-flex items-center gap-2 border-b-2 pt-1 type-label",
              id === active
                ? "border-accent text-ink"
                : "border-transparent text-muted",
            )}
          >
            <Icon className="size-4" />
            {label}
          </span>
        ))}
      </span>
      <span className="ml-auto flex items-center gap-2 py-3 type-body-sm text-muted">
        <Avatar fullName={person.fullName} />
        <span>
          <MockData className="font-medium text-ink">
            {person.fullName}
          </MockData>{" "}
          · {person.title}
        </span>
      </span>
    </MockRegion>
  );
}

export function MockButton({
  variant = "primary",
  icon: Icon,
  children,
}: {
  variant?: ButtonVariant;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className={buttonStyles({ variant })}>
      {Icon && <Icon />}
      {children}
    </span>
  );
}

export function MockTabs({
  items,
}: {
  items: readonly { label: string; count?: number; active?: boolean }[];
}) {
  return (
    <span className={tabsListStyles.underline}>
      {items.map(({ label, count, active }) => (
        <span
          key={label}
          data-state={active ? "active" : "inactive"}
          className={tabsTriggerStyles.underline}
        >
          {label}
          {count !== undefined && <span className="text-muted">{count}</span>}
        </span>
      ))}
    </span>
  );
}

export function MockSegmented({
  items,
}: {
  items: readonly { label: string; icon?: LucideIcon; active?: boolean }[];
}) {
  return (
    <span className={segmentedTrackStyles}>
      {items.map(({ label, icon: Icon, active }) => (
        <span
          key={label}
          data-state={active ? "checked" : "unchecked"}
          className={segmentedItemStyles}
        >
          {Icon && <Icon />}
          {label}
        </span>
      ))}
    </span>
  );
}

/** A labelled select, closed. */
export function MockSelect({ label, value }: { label: string; value: string }) {
  return (
    <span className="flex flex-col gap-1.5">
      <span className="type-label">{label}</span>
      <span className="flex h-10 items-center justify-between rounded-md border border-line-strong bg-surface px-3 text-sm">
        <MockData>{value}</MockData>
        <ChevronDown className="size-4 text-muted" />
      </span>
    </span>
  );
}
