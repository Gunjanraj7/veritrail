import { Download, FilterX } from "lucide-react";
import type { ReactNode } from "react";

import { ActionDot } from "@/components/prototype/audit/action-meta";
import { addedStyles, removedStyles } from "@/components/prototype/text-diff";
import type { AuditAction } from "@/lib/types";

import {
  MockAppBar,
  MockButton,
  MockData,
  MockRegion,
  MockSegmented,
  MockSelect,
} from "./mock-parts";

export const auditMockDescription =
  "The auditor’s audit trail, filtered to record VT-0142: 6 of 38 events, shown as a timeline grouped by day. Each event reads as a sentence, such as “Ananya Kulkarni submitted VT-0142 v3”, with the time, the person’s role, an event ID, their reason, and what changed. A Timeline / Table switch and an Export CSV button sit above it.";

export function AuditMock() {
  return (
    <>
      <MockAppBar active="audit" personId="meera" />
      <div className="flex flex-col px-16 py-7">
        <MockRegion step={1}>
          <p className="type-h2">Audit trail</p>
          <p className="mt-2 type-body text-muted">
            Every time a record was created, submitted, sent back or approved:
            who did it, when, and why.
          </p>
        </MockRegion>

        <MockRegion
          step={2}
          className="mt-6 grid grid-cols-[repeat(3,minmax(0,1fr))_auto] items-end gap-4 rounded-lg border border-line bg-surface p-4"
        >
          <MockSelect label="Record" value="VT-0142" />
          <MockSelect label="Person" value="Everyone" />
          <MockSelect label="Action" value="All actions" />
          <MockButton variant="ghost" icon={FilterX}>
            Clear filters
          </MockButton>
        </MockRegion>

        <MockRegion step={3} className="mt-6 flex items-center gap-4">
          <MockSegmented
            items={[{ label: "Timeline", active: true }, { label: "Table" }]}
          />
          <span className="type-body-sm text-muted">
            <MockData>Showing 6 of 38 events</MockData>
          </span>
          <span className="ml-auto">
            <MockButton variant="secondary" icon={Download}>
              Export filtered CSV
            </MockButton>
          </span>
        </MockRegion>

        <MockRegion step={4} className="mt-7 flex flex-col gap-7">
          <Day date="4 Dec 2026">
            <Event
              action="submitted"
              sentence="Ananya Kulkarni submitted VT-0142 v3"
              meta="14:02 IST · Lab Scientist · EV-0037"
              reasonLabel="Change reason"
              reason="Corrected the instrument to DIS-03 and added the bath temperature."
            >
              Instrument:{" "}
              <del className={removedStyles}>
                <MockData>DIS-02</MockData>
              </del>{" "}
              <ins className={addedStyles}>
                <MockData>DIS-03</MockData>
              </ins>
            </Event>
          </Day>
          <Day date="3 Dec 2026">
            <Event
              action="changes-requested"
              sentence="Rohit Menon requested changes to VT-0142 v2"
              meta="15:20 IST · QA Reviewer · EV-0035"
              reasonLabel="Comment"
              reason="The printout shows this run on DIS-03, not DIS-02. Correct the instrument and add the bath temperature."
            />
          </Day>
        </MockRegion>
      </div>
    </>
  );
}

function Day({ date, children }: { date: string; children: ReactNode }) {
  return (
    <div>
      <p className="type-eyebrow text-muted">
        <MockData>{date}</MockData>
      </p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Event({
  action,
  sentence,
  meta,
  reasonLabel,
  reason,
  children,
}: {
  action: AuditAction;
  sentence: string;
  meta: string;
  reasonLabel: string;
  reason: string;
  /** What changed, if anything. */
  children?: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <ActionDot action={action} />
      <div className="min-w-0 flex-1 pt-1">
        <p className="type-body-sm font-medium">
          <MockData>{sentence}</MockData>
        </p>
        <p className="mt-0.5 type-caption text-muted">
          <MockData className="font-mono">{meta}</MockData>
        </p>
        <p className="mt-2 type-body-sm">
          <span className="text-muted">{reasonLabel}: </span>
          <MockData>{reason}</MockData>
        </p>
        {children && <p className="mt-1 type-body-sm text-muted">{children}</p>}
      </div>
    </div>
  );
}
