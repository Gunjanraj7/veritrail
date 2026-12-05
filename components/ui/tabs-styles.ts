import { segmentedItemStyles, segmentedTrackStyles } from "./segmented-styles";

/*
 * Tab looks, outside tabs.tsx: that file is a client module, and a server
 * component importing a string from it would get a client reference, not the
 * string. The case study's static screen mockups need these too.
 */

export type TabsVariant = "underline" | "segmented";

export const tabsListStyles: Record<TabsVariant, string> = {
  underline: "flex gap-6 border-b border-line",
  segmented: segmentedTrackStyles,
};

// Active tabs change shape as well as colour: an underline, or a raised,
// outlined pill (shared with SegmentedControl).
export const tabsTriggerStyles: Record<TabsVariant, string> = {
  underline:
    "inline-flex cursor-pointer items-center gap-2 type-label whitespace-nowrap text-muted transition-colors hover:text-ink data-[state=active]:text-ink [&_svg]:size-4 -mb-px border-b-2 border-transparent pt-1 pb-2.5 data-[state=active]:border-accent",
  segmented: segmentedItemStyles,
};
