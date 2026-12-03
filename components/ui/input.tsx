"use client";

import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { controlStyles, textControlStyles } from "./control-styles";
import { useFieldControl } from "./field";

export function Input({ className, ...props }: ComponentProps<"input">) {
  const field = useFieldControl();
  return (
    <input
      className={cn(controlStyles, textControlStyles, "h-10", className)}
      {...field}
      {...props}
    />
  );
}
