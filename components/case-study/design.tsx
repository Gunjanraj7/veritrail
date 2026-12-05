import { Plus, Trash2 } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/ui/status-badge";
import { design } from "@/lib/case-study";
import type { RecordStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

import { CaseSection } from "./case-section";
import { ContrastSummary } from "./contrast-summary";
import { AuditMock, auditMockDescription } from "./mocks/audit-mock";
import { MockFrame } from "./mocks/mock-parts";
import { QueueMock, queueMockDescription } from "./mocks/queue-mock";
import { ReviewMock, reviewMockDescription } from "./mocks/review-mock";
import { WireframeMorph } from "./wireframe-morph";

const statuses: readonly RecordStatus[] = [
  "draft",
  "awaiting-review",
  "changes-requested",
  "approved",
];

const swatches = [
  { token: "canvas", label: "Canvas" },
  { token: "surface", label: "Surface" },
  { token: "ink", label: "Ink" },
  { token: "muted", label: "Muted" },
  { token: "accent", label: "Accent" },
  { token: "warning", label: "Warning" },
  { token: "danger", label: "Danger" },
  { token: "success", label: "Success" },
] as const;

const typeSamples = [
  {
    className: "type-h2",
    name: "Heading 2",
    spec: "32/40 semibold",
    sample: "Changes since v2",
  },
  {
    className: "type-body",
    name: "Body",
    spec: "16/24 regular",
    sample: "Corrected the instrument to DIS-03.",
  },
  {
    className: "type-label",
    name: "Label",
    spec: "14/20 medium",
    sample: "Reason for signing",
  },
  {
    className: "type-mono",
    name: "Mono",
    spec: "Plex Mono 14/20, tabular",
    sample: "VT-0142 v3 14:02 IST",
  },
] as const;

const spacingSteps = [1, 2, 4, 6, 8, 12] as const;

export function Design() {
  return (
    <CaseSection id="design" title="Design" lede={design.intro} band>
      <WireframeMorph
        screens={[
          {
            id: "queue",
            ...design.screens.queue,
            mock: (
              <MockFrame description={queueMockDescription}>
                <QueueMock />
              </MockFrame>
            ),
          },
          {
            id: "review",
            ...design.screens.review,
            mock: (
              <MockFrame description={reviewMockDescription}>
                <ReviewMock />
              </MockFrame>
            ),
          },
          {
            id: "audit",
            ...design.screens.audit,
            mock: (
              <MockFrame description={auditMockDescription}>
                <AuditMock />
              </MockFrame>
            ),
          },
        ]}
      />

      <div className="mt-24">
        <h3 className="type-h3">Design system</h3>
        <p className="mt-3 max-w-2xl type-body text-pretty text-muted">
          {design.systemIntro}
        </p>

        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <Specimen title="Colour" className="lg:col-span-2">
            <ul className="grid grid-cols-4 gap-3 sm:grid-cols-8">
              {swatches.map((swatch) => (
                <li key={swatch.token} className="flex flex-col gap-2">
                  <span
                    className="h-12 rounded-md ring-1 ring-line ring-inset"
                    style={{ backgroundColor: `var(--color-${swatch.token})` }}
                  />
                  <span className="type-caption">{swatch.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ContrastSummary />
            </div>
          </Specimen>

          <Specimen title="Type">
            <ul className="flex flex-col divide-y divide-line">
              {typeSamples.map((sample) => (
                <li
                  key={sample.name}
                  className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                >
                  <span className="type-caption text-muted">
                    {sample.name}
                    <br />
                    {sample.spec}
                  </span>
                  <span className={sample.className}>{sample.sample}</span>
                </li>
              ))}
            </ul>
          </Specimen>

          <Specimen title="Spacing">
            <p className="type-body-sm text-muted">
              An 8-point grid: even steps for layout, 4px half-steps only for
              tight gaps inside components.
            </p>
            {/* Squares at actual size, so the steps compare as space, not as numbers. */}
            <ul className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-4">
              {spacingSteps.map((step) => (
                <li key={step} className="flex flex-col items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="rounded-sm bg-accent"
                    style={{
                      width: `calc(var(--spacing) * ${step})`,
                      aspectRatio: "1",
                    }}
                  />
                  <span className="type-caption text-muted tabular-nums">
                    {step * 4}px
                  </span>
                </li>
              ))}
            </ul>
          </Specimen>

          <Specimen title="Status">
            <p className="type-body-sm text-muted">
              Colour, icon shape and label together, so status reads in
              greyscale and without colour vision.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {statuses.map((status) => (
                <li key={status}>
                  <StatusBadge status={status} />
                </li>
              ))}
            </ul>
          </Specimen>

          <Specimen title="Components">
            <p className="type-body-sm text-muted">
              Buttons and a form field showing an error: the message has an
              icon, so it doesn’t rely on the red border.
            </p>
            {/* Samples, not controls: inert keeps them out of the tab order
                and the accessibility tree; the sentence above describes them. */}
            <div inert className="mt-4 flex flex-col gap-6">
              <div className="flex flex-wrap gap-3">
                <Button>Approve and sign…</Button>
                <Button variant="secondary">
                  <Plus aria-hidden="true" />
                  Add note
                </Button>
                <Button variant="ghost">Cancel</Button>
                <Button variant="danger">
                  <Trash2 aria-hidden="true" />
                  Reset
                </Button>
              </div>
              <Field
                label="Reason for signing"
                error="Give a reason, for example “Verified against raw data”."
                required
                className="max-w-sm"
              >
                <Input defaultValue="" />
              </Field>
            </div>
          </Specimen>
        </div>
      </div>
    </CaseSection>
  );
}

function Specimen({
  title,
  className,
  children,
}: {
  title: string;
  /** Layout only. */
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("border-t border-line pt-6", className)}>
      <h4 className="type-h4">{title}</h4>
      <div className="mt-4">{children}</div>
    </div>
  );
}
