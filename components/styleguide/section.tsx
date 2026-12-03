import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type StyleguideSectionProps = {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function StyleguideSection({
  id,
  title,
  description,
  children,
}: StyleguideSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-8 border-t border-line pt-12"
    >
      <h2 id={`${id}-title`} className="type-h3">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl type-body-sm text-muted">{description}</p>
      <div className="mt-8 flex flex-col gap-10">{children}</div>
    </section>
  );
}

type ExampleProps = {
  title: string;
  /** One line of usage guidance shown under the example. */
  note?: string;
  /** `canvas` previews things that sit on the page background, like cards. */
  tone?: "surface" | "canvas";
  children: ReactNode;
};

export function Example({
  title,
  note,
  tone = "surface",
  children,
}: ExampleProps) {
  return (
    <div>
      <h3 className="type-eyebrow text-muted">{title}</h3>
      <div
        className={cn(
          "mt-3 rounded-lg border border-line p-6",
          tone === "canvas" ? "bg-canvas" : "bg-surface",
        )}
      >
        {children}
      </div>
      {note && <p className="mt-2 type-caption text-muted">{note}</p>}
    </div>
  );
}
