import type { ReactNode } from "react";

import type { SectionId } from "@/lib/case-study";
import { cn } from "@/lib/utils";

type CaseSectionProps = {
  id: SectionId;
  title: string;
  /** One or two sentences under the heading. */
  lede?: string;
  /**
   * A white band, for the section that shows the design work itself, so the
   * artefacts stand apart from the story around them.
   */
  band?: boolean;
  children: ReactNode;
};

export function CaseSection({
  id,
  title,
  lede,
  band = false,
  children,
}: CaseSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      // Anchor jumps stop below the sticky header, not under it.
      className={cn(
        "scroll-mt-16 py-16 sm:py-24",
        band && "border-y border-line bg-surface",
      )}
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 id={headingId} className="type-h2 text-balance">
          {title}
        </h2>
        {lede && (
          <p className="mt-4 max-w-2xl type-body-lg text-pretty text-muted">
            {lede}
          </p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
