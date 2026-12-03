import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const tones = {
  accent: "text-accent decoration-accent/40 hover:text-accent-hover",
  // Quieter, for footers and dense UI where teal links would be too loud.
  ink: "text-ink decoration-line-strong",
} as const;

type TextLinkProps = ComponentProps<typeof Link> & {
  tone?: keyof typeof tones;
};

/** Inline link, always underlined so it doesn't rely on colour alone (WCAG 1.4.1). */
export function TextLink({
  tone = "accent",
  className,
  ...props
}: TextLinkProps) {
  return (
    <Link
      className={cn(
        "font-medium underline underline-offset-4 transition-colors hover:decoration-current",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
