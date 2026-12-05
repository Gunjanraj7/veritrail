"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import { createContext, useContext, type ComponentProps } from "react";

import { cn } from "@/lib/utils";

import {
  tabsListStyles,
  tabsTriggerStyles,
  type TabsVariant,
} from "./tabs-styles";

const TabsVariantContext = createContext<TabsVariant>("underline");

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
      className={cn(tabsListStyles[variant], className)}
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
      className={cn(tabsTriggerStyles[variant], className)}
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
