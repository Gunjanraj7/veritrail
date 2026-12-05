"use client";

import { Check, X } from "lucide-react";

import {
  contrastRatio,
  meetsAA,
  WCAG_AA,
  type ContrastKind,
} from "@/lib/contrast";
import { useCssColours } from "@/lib/use-css-colours";
import { cn } from "@/lib/utils";

type Pair = { fg: string; bg: string; kind: ContrastKind; use: string };

// The pairs that carry meaning on screen: body text, the accent, each status.
const pairs: readonly Pair[] = [
  { fg: "ink", bg: "canvas", kind: "text", use: "Body text" },
  { fg: "muted", bg: "surface", kind: "text", use: "Secondary text" },
  { fg: "on-accent", bg: "accent", kind: "text", use: "Primary button" },
  { fg: "warning", bg: "warning-subtle", kind: "text", use: "Awaiting review" },
  { fg: "danger", bg: "danger-subtle", kind: "text", use: "Changes requested" },
  { fg: "success", bg: "success-subtle", kind: "text", use: "Approved" },
  { fg: "neutral", bg: "neutral-subtle", kind: "text", use: "Draft" },
  { fg: "line-strong", bg: "surface", kind: "ui", use: "Input borders" },
  { fg: "focus", bg: "canvas", kind: "ui", use: "Focus ring" },
];

const token = (name: string) => `--color-${name}`;
const names = pairs.flatMap((pair) => [token(pair.fg), token(pair.bg)]);

/**
 * Contrast measured from the live CSS in the visitor's browser, not typed in
 * by hand, so the claim can't drift from the tokens. Before the page
 * hydrates, the ratios show as "…".
 */
export function ContrastSummary() {
  const colours = useCssColours(names);
  const results = pairs.map((pair) => {
    const fg = colours?.get(token(pair.fg));
    const bg = colours?.get(token(pair.bg));
    const ratio = fg && bg ? contrastRatio(fg, bg) : null;
    return { pair, ratio, pass: ratio !== null && meetsAA(ratio, pair.kind) };
  });
  const measured = results.every((result) => result.ratio !== null);
  const passing = results.filter((result) => result.pass).length;

  return (
    <div>
      <p className="type-body-sm text-muted" aria-live="polite">
        {measured
          ? `${passing} of ${results.length} pairs meet WCAG AA, measured from the live CSS in your browser.`
          : "Measuring contrast…"}
      </p>
      <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {results.map(({ pair, ratio, pass }) => (
          <li key={pair.use} className="flex items-center gap-3 type-body-sm">
            <span
              aria-hidden="true"
              style={{
                color: `var(${token(pair.fg)})`,
                borderColor: `var(${token(pair.fg)})`,
                backgroundColor: `var(${token(pair.bg)})`,
              }}
              className={cn(
                "inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-sm font-semibold ring-1 ring-line ring-inset",
                pair.kind === "ui" && "border-2",
              )}
            >
              {pair.kind === "text" ? "Aa" : ""}
            </span>
            <span className="min-w-0 flex-1">{pair.use}</span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1 font-medium tabular-nums",
                ratio === null
                  ? "text-muted"
                  : pass
                    ? "text-success"
                    : "text-danger",
              )}
            >
              {ratio === null ? (
                "…"
              ) : (
                <>
                  {pass ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : (
                    <X aria-hidden="true" className="size-3.5" />
                  )}
                  {ratio.toFixed(2)}:1
                  <span className="sr-only">
                    {pass
                      ? ", passes"
                      : `, fails: needs ${WCAG_AA[pair.kind]} to 1`}
                  </span>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
