import { cn } from "@/lib/utils";

const sizes = {
  sm: "size-8 text-xs",
  lg: "size-12 text-base",
} as const;

type AvatarProps = {
  fullName: string;
  size?: keyof typeof sizes;
  /** Layout only. */
  className?: string;
};

/**
 * Initials in a tinted circle. Everyone in Veritrail is invented, so nobody
 * gets a stock photo of a real face. Hidden from screen readers: the name is
 * always written next to it.
 */
export function Avatar({ fullName, size = "sm", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-accent-subtle font-semibold text-accent",
        sizes[size],
        className,
      )}
    >
      {initials(fullName)}
    </span>
  );
}

function initials(fullName: string): string {
  return fullName
    .split(" ")
    .map((part) => part[0])
    .join("");
}
