"use client";

import { TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { recordStatusMeta, StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { people, personaByRole } from "@/lib/people";
import {
  auditActionLabels,
  canEdit,
  canReview,
  currentVersion,
  formatResult,
  recordTitle,
  specStatus,
} from "@/lib/records";
import { useDemoStore } from "@/lib/store";
import { formatDateTime } from "@/lib/time";
import type { DemoData, Person, RecordStatus } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

const statuses = Object.keys(recordStatusMeta) as RecordStatus[];

/**
 * Temporary: shows the seeded data so it can be checked before the real
 * screens exist. The queue, record and audit screens replace it.
 */
export function DemoDataPreview({ className }: { className?: string }) {
  const hydrated = useHydrated();
  const data = useDemoStore((state) => state.data);
  const role = useDemoStore((state) => state.role);

  if (!hydrated || !data) {
    return (
      <p role="status" className={cn("type-body-sm text-muted", className)}>
        Loading demo data…
      </p>
    );
  }

  const persona = people[personaByRole[role]];

  return (
    <div className={cn("flex flex-col gap-12", className)}>
      <RecordsSection data={data} persona={persona} />
      <EventsSection data={data} />
    </div>
  );
}

function RecordsSection({
  data,
  persona,
}: {
  data: DemoData;
  persona: Person;
}) {
  const editable = data.records.filter((r) => canEdit(r, persona)).length;
  const reviewable = data.records.filter((r) => canReview(r, persona)).length;
  const access =
    persona.role === "scientist"
      ? `${persona.name} can edit ${editable} of these records: their own drafts and records with changes requested.`
      : persona.role === "reviewer"
        ? `${persona.name} can review ${reviewable} records awaiting review.`
        : `${persona.name} has read-only access to every record and the full audit trail.`;

  return (
    <section aria-labelledby="records-heading" className="flex flex-col gap-4">
      <div>
        <h2 id="records-heading" className="type-h4">
          Records
        </h2>
        <p className="mt-1 type-body-sm text-muted">
          Seeded {formatDateTime(data.seededAt)}. {access}
        </p>
      </div>

      <ul
        className="flex flex-wrap gap-x-6 gap-y-2"
        aria-label="Records by status"
      >
        {statuses.map((status) => (
          <li key={status} className="flex items-center gap-2 type-body-sm">
            <StatusBadge status={status} />
            <span className="type-mono">
              {data.records.filter((r) => r.status === status).length}
            </span>
          </li>
        ))}
      </ul>

      <Table>
        <TableCaption srOnly>All demo records, oldest first</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Record</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Version</TableHead>
            <TableHead>Result</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last change</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.records.map((record) => {
            const { version, fields } = currentVersion(record);
            return (
              <TableRow key={record.id}>
                <TableCell className="type-mono">{record.id}</TableCell>
                <TableCell>{recordTitle(fields)}</TableCell>
                <TableCell>{people[record.ownerId].name}</TableCell>
                <TableCell className="type-mono">v{version}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center gap-2">
                    <span className="type-mono">{formatResult(fields)}</span>
                    {specStatus(fields) === "out-of-spec" && (
                      <Badge tone="warning" icon={TriangleAlert}>
                        Out of spec
                      </Badge>
                    )}
                  </span>
                </TableCell>
                <TableCell>
                  <StatusBadge status={record.status} />
                </TableCell>
                <TableCell className="type-mono whitespace-nowrap text-muted">
                  {formatDateTime(record.updatedAt)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </section>
  );
}

function EventsSection({ data }: { data: DemoData }) {
  const latest = data.events.slice(-8).reverse();

  return (
    <section aria-labelledby="events-heading" className="flex flex-col gap-4">
      <div>
        <h2 id="events-heading" className="type-h4">
          Latest audit events
        </h2>
        <p className="mt-1 type-body-sm text-muted">
          {data.events.length} events in total, newest first. Draft saves aren’t
          audited: nobody has relied on a draft yet.
        </p>
      </div>
      <ol className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface">
        {latest.map((event) => (
          <li
            key={event.id}
            className="flex flex-col gap-1 px-4 py-3 type-body-sm sm:flex-row sm:gap-4"
          >
            <span className="shrink-0 type-mono text-muted sm:w-52">
              {formatDateTime(event.at)}
            </span>
            <span>
              <span className="font-medium">{people[event.actorId].name}</span>{" "}
              {auditActionLabels[event.action]}{" "}
              <span className="type-mono">
                {event.recordId} v{event.version}
              </span>
              {event.reason && (
                <span className="text-muted"> · {event.reason}</span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
