"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { controlStyles } from "./control-styles";
import { useFieldControl } from "./field";

/**
 * A native <select> styled to match the other controls. Native gives the best
 * keyboard, screen-reader and mobile behaviour for free; only the open list
 * keeps the operating system's styling. `className` sizes the wrapper.
 */
export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  const field = useFieldControl();
  return (
    <div className={cn("relative", className)}>
      <select
        className={cn(
          controlStyles,
          "h-10 cursor-pointer appearance-none pr-10",
        )}
        {...field}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
