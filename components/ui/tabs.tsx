"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import { createContext, useContext, type ComponentProps } from "react";

import { cn } from "@/lib/utils";

type TabsVariant = "underline" | "segmented";

const TabsVariantContext = createContext<TabsVariant>("underline");

const listStyles: Record<TabsVariant, string> = {
  underline: "flex gap-6 border-b border-line",
  segmented:
    "inline-flex gap-1 self-start rounded-md border border-line bg-surface-muted p-1",
};

// Active tabs change shape as well as colour: an underline, or a raised pill.
const triggerStyles: Record<TabsVariant, string> = {
  underline:
    "-mb-px border-b-2 border-transparent pt-1 pb-2.5 data-[state=active]:border-accent",
  segmented:
    "rounded-sm px-3 py-1 data-[state=active]:bg-surface data-[state=active]:shadow-sm",
};

type TabsProps = ComponentProps<typeof TabsPrimitive.Root> & {
  /** `segmented` is the compact style for switching views of the same content. */
  variant?: TabsVariant;
};

/**
 * Radix Tabs: arrow keys move between tabs, Home/End jump to the ends, and
 * each panel is linked to its tab for screen readers.
 */
export function Tabs({
  variant = "underline",
  className,
  ...props
}: TabsProps) {
  return (
    <TabsVariantContext value={variant}>
      <TabsPrimitive.Root
        className={cn("flex flex-col gap-4", className)}
        {...props}
      />
    </TabsVariantContext>
  );
}

export function TabsList({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.List>) {
  const variant = useContext(TabsVariantContext);
  return (
    <TabsPrimitive.List
      className={cn(listStyles[variant], className)}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = useContext(TabsVariantContext);
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 type-label whitespace-nowrap text-muted transition-colors hover:text-ink data-[state=active]:text-ink [&_svg]:size-4",
        triggerStyles[variant],
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content className={cn("rounded-sm", className)} {...props} />
  );
}
