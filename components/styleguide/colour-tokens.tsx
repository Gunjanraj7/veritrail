"use client";

import { Check, X } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";

import {
  contrastRatio,
  meetsAA,
  parseRgb,
  toHex,
  WCAG_AA,
  type ContrastKind,
  type Rgb,
} from "@/lib/contrast";
import { cn } from "@/lib/utils";

type ContrastCheck = { fg: string; bg: string; kind: ContrastKind };
type Swatch = { token: string; use: string; check?: ContrastCheck };

const semanticGroups: { title: string; swatches: Swatch[] }[] = [
  {
    title: "Surfaces",
    swatches: [
      {
        token: "canvas",
        use: "Page background",
        check: { fg: "ink", bg: "canvas", kind: "text" },
      },
      {
        token: "surface",
        use: "Cards, panels, inputs",
        check: { fg: "muted", bg: "surface", kind: "text" },
      },
      {
        token: "surface-muted",
        use: "Table headers, row hover",
        check: { fg: "muted", bg: "surface-muted", kind: "text" },
      },
    ],
  },
  {
    title: "Lines",
    swatches: [
      { token: "line", use: "Decorative dividers: exempt from contrast rules" },
      {
        token: "line-strong",
        use: "Form-control borders",
        check: { fg: "line-strong", bg: "surface", kind: "ui" },
      },
    ],
  },
  {
    title: "Text",
    swatches: [
      {
        token: "ink",
        use: "Primary text",
        check: { fg: "ink", bg: "surface", kind: "text" },
      },
      {
        token: "muted",
        use: "Secondary text and hints",
        check: { fg: "muted", bg: "canvas", kind: "text" },
      },
    ],
  },
  {
    title: "Accent",
    swatches: [
      {
        token: "accent",
        use: "Primary buttons, links",
        check: { fg: "on-accent", bg: "accent", kind: "text" },
      },
      {
        token: "accent-hover",
        use: "Hover and pressed",
        check: { fg: "on-accent", bg: "accent-hover", kind: "text" },
      },
      {
        token: "accent-subtle",
        use: "Selected and tinted areas",
        check: { fg: "accent", bg: "accent-subtle", kind: "text" },
      },
      { token: "on-accent", use: "Text and icons on accent" },
      {
        token: "focus",
        use: "Keyboard focus ring",
        check: { fg: "focus", bg: "canvas", kind: "ui" },
      },
    ],
  },
  {
    title: "Status",
    swatches: [
      {
        token: "success",
        use: "Approved",
        check: { fg: "success", bg: "success-subtle", kind: "text" },
      },
      { token: "success-subtle", use: "Approved background" },
      {
        token: "warning",
        use: "Awaiting review",
        check: { fg: "warning", bg: "warning-subtle", kind: "text" },
      },
      { token: "warning-subtle", use: "Awaiting background" },
      {
        token: "danger",
        use: "Changes requested, errors, destructive actions",
        check: { fg: "danger", bg: "danger-subtle", kind: "text" },
      },
      { token: "danger-subtle", use: "Changes-requested background" },
      {
        token: "danger-hover",
        use: "Destructive button hover",
        check: { fg: "on-danger", bg: "danger-hover", kind: "text" },
      },
      { token: "on-danger", use: "Text and icons on danger" },
      {
        token: "neutral",
        use: "Draft",
        check: { fg: "neutral", bg: "neutral-subtle", kind: "text" },
      },
      { token: "neutral-subtle", use: "Draft background" },
    ],
  },
];

const primitives = [
  "white",
  "slate-25",
  "slate-50",
  "slate-100",
  "slate-200",
  "slate-400",
  "slate-600",
  "slate-900",
  "teal-50",
  "teal-600",
  "teal-700",
  "teal-800",
  "green-50",
  "green-700",
  "amber-50",
  "amber-700",
  "red-50",
  "red-700",
  "red-800",
];

const semanticVar = (token: string) => `--color-${token}`;
const primitiveVar = (name: string) => `--${name}`;

const cssVars = [
  ...semanticGroups.flatMap((group) =>
    group.swatches.flatMap((swatch) => [
      semanticVar(swatch.token),
      ...(swatch.check
        ? [semanticVar(swatch.check.fg), semanticVar(swatch.check.bg)]
        : []),
    ]),
  ),
  ...primitives.map(primitiveVar),
];

let cachedSnapshot: string | undefined;

/**
 * Lets the browser resolve every token through a probe element, so var()
 * chains, any colour format and future theme overrides all come back as
 * plain rgb(). A missing token falls back to transparent and is reported.
 * Cached, because tokens don't change while the page is open.
 */
function readColours(): string {
  if (cachedSnapshot === undefined) {
    const probe = document.createElement("span");
    document.body.append(probe);
    const colours: Record<string, string | null> = {};
    for (const name of new Set(cssVars)) {
      probe.style.color = `var(${name}, transparent)`;
      const value = getComputedStyle(probe).color;
      colours[name] = /,\s*0\)$|\/\s*0\)$/.test(value) ? null : value;
    }
    probe.remove();
    cachedSnapshot = JSON.stringify(colours);
  }
  return cachedSnapshot;
}

const subscribe = () => () => {};
const getServerSnapshot = () => "";

type ColourMap = ReadonlyMap<string, Rgb>;

function useResolvedColours(): ColourMap | null {
  const snapshot = useSyncExternalStore(
    subscribe,
    readColours,
    getServerSnapshot,
  );
  return useMemo(() => {
    if (!snapshot) return null;
    const map = new Map<string, Rgb>();
    for (const [name, value] of Object.entries(
      JSON.parse(snapshot) as Record<string, string | null>,
    )) {
      const rgb = value ? parseRgb(value) : null;
      if (rgb) map.set(name, rgb);
    }
    return map;
  }, [snapshot]);
}

function hexFor(colours: ColourMap | null, name: string): string {
  if (!colours) return "…";
  const rgb = colours.get(name);
  return rgb ? toHex(rgb) : "missing";
}

function ContrastResult({
  check,
  colours,
}: {
  check: ContrastCheck;
  colours: ColourMap | null;
}) {
  const fg = colours?.get(semanticVar(check.fg));
  const bg = colours?.get(semanticVar(check.bg));
  const ratio = fg && bg ? contrastRatio(fg, bg) : null;
  const pass = ratio !== null && meetsAA(ratio, check.kind);
  const sampleStyle = {
    color: `var(${semanticVar(check.fg)})`,
    borderColor: `var(${semanticVar(check.fg)})`,
    backgroundColor: `var(${semanticVar(check.bg)})`,
  };

  return (
    <div className="flex items-center gap-2 border-t border-line pt-2 type-caption">
      {check.kind === "text" ? (
        <span
          aria-hidden="true"
          style={sampleStyle}
          className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-sm font-semibold ring-1 ring-line ring-inset"
        >
          Aa
        </span>
      ) : (
        <span
          aria-hidden="true"
          style={sampleStyle}
          className="size-6 shrink-0 rounded-sm border-2"
        />
      )}
      <span className="min-w-0 text-muted">
        {check.fg} on {check.bg}
      </span>
      {ratio === null ? (
        <span className="ml-auto text-muted">…</span>
      ) : (
        <span
          className={cn(
            "ml-auto inline-flex shrink-0 items-center gap-1 font-medium",
            pass ? "text-success" : "text-danger",
          )}
        >
          {pass ? (
            <Check aria-hidden="true" className="size-3.5" />
          ) : (
            <X aria-hidden="true" className="size-3.5" />
          )}
          {ratio.toFixed(2)}:1{" "}
          {pass ? "AA" : `fails (needs ${WCAG_AA[check.kind]})`}
        </span>
      )}
    </div>
  );
}

/** Colour tokens with live values and WCAG contrast, read from the real CSS. */
export function ColourTokens() {
  const colours = useResolvedColours();

  return (
    <div className="flex flex-col gap-10">
      {semanticGroups.map((group) => (
        <div key={group.title}>
          <h3 className="type-eyebrow text-muted">{group.title}</h3>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {group.swatches.map((swatch) => (
              <li
                key={swatch.token}
                className="overflow-hidden rounded-lg border border-line bg-surface"
              >
                <div
                  className="h-14 border-b border-line"
                  style={{
                    backgroundColor: `var(${semanticVar(swatch.token)})`,
                  }}
                />
                <div className="flex flex-col gap-2 p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <code className="type-mono text-ink">{swatch.token}</code>
                    <span className="font-mono type-caption text-muted">
                      {hexFor(colours, semanticVar(swatch.token))}
                    </span>
                  </div>
                  <p className="type-caption text-muted">{swatch.use}</p>
                  {swatch.check && (
                    <ContrastResult check={swatch.check} colours={colours} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h3 className="type-eyebrow text-muted">
          Primitives · not used directly in components
        </h3>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
          {primitives.map((name) => (
            <li key={name} className="flex items-center gap-3">
              <span
                className="size-8 shrink-0 rounded-md ring-1 ring-line ring-inset"
                style={{ backgroundColor: `var(${primitiveVar(name)})` }}
              />
              <span className="flex flex-col">
                <code className="font-mono type-caption text-ink">{name}</code>
                <span className="font-mono type-caption text-muted">
                  {hexFor(colours, primitiveVar(name))}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
