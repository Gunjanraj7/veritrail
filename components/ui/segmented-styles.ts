/*
 * One look for two components: segmented Tabs (switch what's shown) and
 * SegmentedControl (pick a value). Shared here so they can't drift apart.
 */

export const segmentedTrackStyles =
  "inline-flex gap-1 self-start rounded-md border border-line bg-surface-muted p-1";

/*
 * The selected segment is a white pill with a line-strong border. The pill
 * alone is 1.11:1 against the grey track, too faint to show which one is
 * selected; the border makes that edge 3.28:1, past the 3:1 that WCAG 1.4.11
 * asks of a state indicator. Unselected segments keep a transparent border
 * so nothing shifts when the selection moves.
 *
 * Tabs mark the selected item data-state="active" and radios "checked", so
 * both selectors are listed; each component only ever matches one of them.
 */
export const segmentedItemStyles =
  "inline-flex cursor-pointer items-center gap-2 rounded-sm border border-transparent px-3 py-1 type-label whitespace-nowrap text-muted transition-colors select-none hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 data-[state=active]:border-line-strong data-[state=active]:bg-surface data-[state=active]:text-ink data-[state=active]:shadow-sm data-[state=checked]:border-line-strong data-[state=checked]:bg-surface data-[state=checked]:text-ink data-[state=checked]:shadow-sm [&_svg]:size-4 [&_svg]:shrink-0";
