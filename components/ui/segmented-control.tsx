// No "use client" on purpose: this always needs an onValueChange callback, so
// only client components can render it, which already makes it client code.
// The directive is only needed where a server component renders a client one.

import type { LucideIcon } from "lucide-react";
import { RadioGroup } from "radix-ui";
import { useId } from "react";

import { cn } from "@/lib/utils";

import { segmentedItemStyles, segmentedTrackStyles } from "./segmented-styles";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  icon?: LucideIcon;
};

type SegmentedControlProps<T extends string> = {
  /** Shown before the options; also the group's accessible name. */
  label: string;
  options: readonly SegmentedOption<T>[];
  /** Undefined selects nothing, e.g. while a saved value is loading. */
  value: T | undefined;
  onValueChange: (value: T) => void;
  disabled?: boolean;
  /** Layout only. */
  className?: string;
};

/**
 * Picks one of a few values shown side by side, like "View as". It's a Radix
 * radio group rather than tabs because it changes a setting instead of
 * revealing a panel. Tab moves into and out of the group as one stop, and
 * the arrow keys move between options and select them.
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onValueChange,
  disabled,
  className,
}: SegmentedControlProps<T>) {
  const labelId = useId();

  function handleValueChange(next: string) {
    // Map Radix's plain string back to a typed option instead of casting.
    const option = options.find((o) => o.value === next);
    if (option) onValueChange(option.value);
  }

  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-3 gap-y-1", className)}
    >
      <span id={labelId} className="type-label text-muted">
        {label}
      </span>
      <RadioGroup.Root
        aria-labelledby={labelId}
        orientation="horizontal"
        // Always controlled: "" means nothing selected yet.
        value={value ?? ""}
        onValueChange={handleValueChange}
        disabled={disabled}
        className={segmentedTrackStyles}
      >
        {options.map(
          ({ value: optionValue, label: optionLabel, icon: Icon }) => (
            <RadioGroup.Item
              key={optionValue}
              value={optionValue}
              className={segmentedItemStyles}
            >
              {/* The icons are decoration: on a phone they make way, so
                  three roles fit across 360px. */}
              {Icon && <Icon aria-hidden="true" className="max-sm:hidden" />}
              {optionLabel}
            </RadioGroup.Item>
          ),
        )}
      </RadioGroup.Root>
    </div>
  );
}
