type ClassValue = string | false | null | undefined;

/**
 * Joins class names and skips falsy values. There's deliberately no
 * class-merging library: components express visual changes through typed
 * variants and accept `className` for layout only (margin, width, grid
 * placement), so their own classes never need overriding.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
