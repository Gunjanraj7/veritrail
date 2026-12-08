import { StatusBadge } from "@/components/ui/status-badge";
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
import {
  currentVersion,
  formatResult,
  nextStep,
  recordTitle,
} from "@/lib/records";
import { formatDateTime } from "@/lib/time";
import type { LabRecord, Person } from "@/lib/types";
import { cn } from "@/lib/utils";

import { SpecFlag } from "../spec-flag";

type RecordTableProps = {
  records: readonly LabRecord[];
  viewer: Person;
  caption: string;
  /** Tinted, e.g. the record just submitted. */
  highlightId?: string;
  /** The row the guided tour points at, if it's in this table. */
  tourRecordId?: string;
  /** Layout only. */
  className?: string;
};

export function RecordTable({
  records,
  viewer,
  caption,
  highlightId,
  tourRecordId,
  className,
}: RecordTableProps) {
  return (
    <Table data-tour="queue-table" label={caption} className={className}>
      <TableCaption srOnly>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Record</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Result</TableHead>
          <TableHead>Status</TableHead>
          {/* Answers "where is it stuck, and with whom?" without opening it. */}
          <TableHead>Next step</TableHead>
          <TableHead>Last change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {records.map((record) => {
          const { version, fields } = currentVersion(record);
          return (
            <TableRow
              key={record.id}
              data-tour={record.id === tourRecordId ? "hero-record" : undefined}
              className={cn(record.id === highlightId && "bg-accent-subtle")}
            >
              <TableCell className="whitespace-nowrap">
                <TextLink
                  href={`/app/record/${record.id}`}
                  className="type-mono"
                >
                  {record.id}
                </TextLink>{" "}
                <span className="type-mono text-muted">v{version}</span>
              </TableCell>
              <TableCell>{recordTitle(fields)}</TableCell>
              <TableCell>{people[record.ownerId].name}</TableCell>
              <TableCell>
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="type-mono">{formatResult(fields)}</span>
                  <SpecFlag fields={fields} />
                </span>
              </TableCell>
              <TableCell>
                <StatusBadge status={record.status} />
              </TableCell>
              <TableCell>{nextStep(record, viewer)}</TableCell>
              <TableCell className="type-mono whitespace-nowrap text-muted">
                {formatDateTime(record.updatedAt)}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
