import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * A real <table>, so screen readers can announce row and column headers.
 * The wrapper scrolls sideways on narrow screens instead of squashing columns.
 * `className` goes on the wrapper.
 */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto rounded-lg border border-line bg-surface",
        className,
      )}
    >
      <table
        className="w-full border-collapse text-left type-body-sm tabular-nums"
        {...props}
      />
    </div>
  );
}

export function TableCaption({
  srOnly = false,
  className,
  ...props
}: ComponentProps<"caption"> & { srOnly?: boolean }) {
  return (
    <caption
      className={cn(
        srOnly ? "sr-only" : "px-4 py-3 text-left type-label",
        className,
      )}
      {...props}
    />
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      className={cn("border-b border-line bg-surface-muted", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={cn("divide-y divide-line", className)} {...props} />;
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      className={cn("transition-colors hover:bg-surface-muted/60", className)}
      {...props}
    />
  );
}

export function TableHead({
  scope = "col",
  className,
  ...props
}: ComponentProps<"th">) {
  return (
    <th
      scope={scope}
      className={cn(
        "px-4 py-3 type-caption font-medium whitespace-nowrap text-muted",
        className,
      )}
      {...props}
    />
  );
}

type TableCellProps = ComponentProps<"td"> & {
  /** `top` for rows whose cells wrap to different heights, so text lines up. */
  verticalAlign?: "middle" | "top";
};

export function TableCell({
  verticalAlign = "middle",
  className,
  ...props
}: TableCellProps) {
  return (
    <td
      className={cn(
        "px-4 py-3",
        verticalAlign === "top" ? "align-top" : "align-middle",
        className,
      )}
      {...props}
    />
  );
}
