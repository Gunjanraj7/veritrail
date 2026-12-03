import { cn } from "@/lib/utils";

const spacingSteps = [1, 2, 3, 4, 6, 8, 12, 16, 24];

export function SpacingScale() {
  return (
    <ul className="flex flex-col gap-3">
      {spacingSteps.map((step) => (
        <li
          key={step}
          className="grid grid-cols-[4.5rem_3.5rem_minmax(0,1fr)] items-center gap-4"
        >
          <code className="font-mono type-caption text-ink">p-{step}</code>
          <span className="font-mono type-caption text-muted">
            {step * 4}px
          </span>
          <span className="flex items-center gap-3">
            <span
              className={cn(
                "h-3 shrink-0 rounded-sm",
                // Odd steps are half-steps of the 8-pt grid, for tight gaps only.
                step % 2 === 0 ? "bg-accent" : "bg-line-strong",
              )}
              style={{ width: `calc(var(--spacing) * ${step})` }}
            />
            {step % 2 !== 0 && (
              <span className="type-caption text-muted">half-step</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

const radii = [
  { className: "rounded-sm", label: "sm · 4px", use: "Badges, small controls" },
  { className: "rounded-md", label: "md · 6px", use: "Buttons, inputs" },
  { className: "rounded-lg", label: "lg · 10px", use: "Cards, dialogs" },
  { className: "rounded-xl", label: "xl · 16px", use: "Large panels" },
];

export function RadiusScale() {
  return (
    <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {radii.map((radius) => (
        <li key={radius.className} className="flex flex-col gap-2">
          <div
            className={cn(
              "h-16 border-2 border-line-strong bg-surface-muted",
              radius.className,
            )}
          />
          <code className="font-mono type-caption text-ink">
            {radius.label}
          </code>
          <span className="type-caption text-muted">{radius.use}</span>
        </li>
      ))}
    </ul>
  );
}

const shadows = [
  { className: "shadow-sm", use: "Cards, alongside a border" },
  { className: "shadow-md", use: "Tooltips and menus" },
  { className: "shadow-lg", use: "Dialogs" },
];

export function ElevationScale() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {shadows.map((shadow) => (
        <li
          key={shadow.className}
          className={cn(
            "flex h-24 flex-col justify-end gap-1 rounded-lg bg-surface p-4",
            shadow.className,
          )}
        >
          <code className="font-mono type-caption text-ink">
            {shadow.className}
          </code>
          <span className="type-caption text-muted">{shadow.use}</span>
        </li>
      ))}
    </ul>
  );
}
