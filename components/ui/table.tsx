"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

import { cn } from "@/lib/utils";

type TableProps = ComponentProps<"table"> & {
  /**
   * Names the scroll area when the table is wider than its box, e.g.
   * "Usability test tasks". Screen readers announce it on focus.
   */
  label?: string;
};

/**
 * A real <table>, so screen readers can announce row and column headers.
 * The wrapper scrolls sideways on narrow screens instead of squashing columns.
 * `className` goes on the wrapper.
 *
 * Some browsers (Safari) never put a scrolling box in the tab order, so a
 * keyboard user couldn't reach the hidden columns. While the table overflows,
 * the wrapper becomes a focusable, labelled region that arrow keys scroll;
 * while it fits, it stays out of the tab order.
 */
export function Table({ className, label = "Table", ...props }: TableProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const box = wrapper.current;
    if (!box) return;
    // Fires once on observe, then whenever the box or the table resizes.
    const observer = new ResizeObserver(() =>
      setScrolls(box.scrollWidth > box.clientWidth + 1),
    );
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapper}
      className={cn(
        "w-full overflow-x-auto rounded-lg border border-line bg-surface",
        className,
      )}
      {...(scrolls && {
        role: "region",
        tabIndex: 0,
        "aria-label": `${label}, scrolls sideways`,
      })}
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
