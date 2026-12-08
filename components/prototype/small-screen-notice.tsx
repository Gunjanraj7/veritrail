import { Monitor } from "lucide-react";

/**
 * Pure CSS (hidden from `md` up), so it's right on the first paint and never
 * flashes. The read-only behaviour itself comes from `useIsCompact`.
 */
export function SmallScreenNotice() {
  return (
    <div className="border-b border-line bg-accent-subtle md:hidden">
      <p className="mx-auto flex max-w-6xl gap-3 px-6 py-3 type-body-sm">
        <Monitor
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-accent"
        />
        <span>
          <span className="font-medium">
            Best viewed on a laptop or desktop.
          </span>{" "}
          On a small screen the prototype is read-only: you can browse records,
          their changes and the audit trail, but editing, reviewing and signing
          need a wider window.
        </span>
      </p>
    </div>
  );
}
