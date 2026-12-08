import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TextLink } from "@/components/ui/text-link";
import { people } from "@/lib/people";
import { fieldLabels } from "@/lib/records";
import { formatDateTime } from "@/lib/time";
import type { AuditEvent } from "@/lib/types";

import { ActionBadge } from "./action-meta";

/**
 * The same events as rows, for people who scan and compare. It lists which
 * fields changed; the timeline and the CSV carry the full before and after.
 */
export function AuditTable({ events }: { events: readonly AuditEvent[] }) {
  return (
    <Table label="Audit events">
      <TableCaption srOnly>Audit events, newest first</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Time (IST)</TableHead>
          <TableHead>Record</TableHead>
          <TableHead>Action</TableHead>
          <TableHead>User</TableHead>
          <TableHead>Reason or comment</TableHead>
          <TableHead>Fields changed</TableHead>
          <TableHead>Event</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => {
          const person = people[event.actorId];
          return (
            <TableRow key={event.id}>
              <TableCell className="type-mono whitespace-nowrap">
                {formatDateTime(event.at)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <TextLink
                  href={`/app/record/${event.recordId}`}
                  className="type-mono"
                >
                  {event.recordId}
                </TextLink>{" "}
                <span className="type-mono text-muted">v{event.version}</span>
              </TableCell>
              <TableCell>
                <ActionBadge action={event.action} />
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {person.fullName}
                <span className="block type-caption text-muted">
                  {person.title}
                </span>
              </TableCell>
              <TableCell className="min-w-56">
                {event.reason ?? <span className="text-muted">—</span>}
              </TableCell>
              <TableCell>
                {event.changes.length > 0 ? (
                  event.changes.map((c) => fieldLabels[c.field]).join(", ")
                ) : (
                  <span className="text-muted">—</span>
                )}
              </TableCell>
              <TableCell className="type-mono whitespace-nowrap text-muted">
                {event.id}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
