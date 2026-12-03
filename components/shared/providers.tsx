"use client";

import type { ReactNode } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * App-wide client providers. A single TooltipProvider lets tooltips share
 * timing: once one is open, moving to the next shows it instantly.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider delayDuration={300} skipDelayDuration={200}>
      {children}
    </TooltipProvider>
  );
}
