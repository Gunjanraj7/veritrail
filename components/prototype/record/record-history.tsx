import { Badge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/text-link";
import { formatDateTime } from "@/lib/time";
import type { AuditEvent, LabRecord } from "@/lib/types";

import { AuditTimeline } from "../audit/audit-timeline";

/** Every version and every audited event for one record, newest first. */
export function RecordHistory({
  record,
  events,
}: {
  record: LabRecord;
  events: readonly AuditEvent[];
}) {
  const versions = [...record.versions].reverse();
  const recordEvents = events.filter((e) => e.recordId === record.id).reverse();
  const latest = record.versions.length;

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="versions-heading">
        <h2 id="versions-heading" className="type-h3">
          Versions
        </h2>
        <p className="mt-1 type-body-sm text-muted">
          A submitted version is never edited: changes start a new one.
        </p>
        <ol className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          {versions.map((v) => (
            <li
              key={v.version}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-1 px-4 py-3 type-body-sm"
            >
              <span className="w-8 type-mono font-medium">v{v.version}</span>
              <span className="text-muted">
                {v.submittedAt
                  ? `Submitted ${formatDateTime(v.submittedAt)}`
                  : `Draft, started ${formatDateTime(v.createdAt)}`}
              </span>
              {v.version === latest && <Badge>Current</Badge>}
              {v.changeReason && (
                <span className="basis-full pl-14">
                  <span className="text-muted">Reason: </span>
                  {v.changeReason}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="record-events-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="record-events-heading" className="type-h3">
            Audit events
          </h2>
          <TextLink
            href={`/app/audit?record=${record.id}`}
            className="type-body-sm"
          >
            Open in the audit trail
          </TextLink>
        </div>
        <div className="mt-4 rounded-lg border border-line bg-surface p-6">
          <AuditTimeline
            events={recordEvents}
            showRecord={false}
            dayHeading="h3"
          />
        </div>
      </section>
    </div>
  );
}
