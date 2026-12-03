"use client";

import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { controlStyles, textControlStyles } from "./control-styles";
import { useFieldControl } from "./field";

export function Textarea({
  className,
  rows = 4,
  ...props
}: ComponentProps<"textarea">) {
  const field = useFieldControl();
  return (
    <textarea
      rows={rows}
      className={cn(
        controlStyles,
        textControlStyles,
        "min-h-20 resize-y py-2",
        className,
      )}
      {...field}
      {...props}
    />
  );
}
