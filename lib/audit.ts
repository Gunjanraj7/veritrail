import { toCsv } from "./csv";
import { people } from "./people";
import { auditActionLabels, fieldLabels } from "./records";
import { formatDateTime, istDateKey } from "./time";
import type { AuditAction, AuditEvent, FieldChange, PersonId } from "./types";

export const auditActions: readonly AuditAction[] = [
  "created",
  "submitted",
  "changes-requested",
  "approved",
];

/** Noun forms for filters and table cells. */
export const auditActionNames: Record<AuditAction, string> = {
  created: "Created",
  submitted: "Submitted",
  "changes-requested": "Changes requested",
  approved: "Approved",
};

/** What an event's free text is called, which depends on the action. */
export const reasonLabels: Record<AuditAction, string> = {
  created: "Note",
  submitted: "Change reason",
  "changes-requested": "Comment",
  approved: "Signature reason",
};

/** Empty string means "any". Dates are IST calendar days, "YYYY-MM-DD", inclusive. */
export type AuditFilters = {
  record: string;
  person: PersonId | "";
  action: AuditAction | "";
  from: string;
  to: string;
};

export const noFilters: AuditFilters = {
  record: "",
  person: "",
  action: "",
  from: "",
  to: "",
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Filters from the URL query. They live in the URL so a filtered view can be
 * linked to (a record page links to its own history) and survives a reload.
 * Unknown values are ignored rather than trusted.
 */
export function parseFilters(query: {
  get: (key: string) => string | null;
}): AuditFilters {
  const person = query.get("person") ?? "";
  const action = query.get("action") ?? "";
  const from = query.get("from") ?? "";
  const to = query.get("to") ?? "";
  return {
    record: query.get("record")?.trim() ?? "",
    person: isPersonId(person) ? person : "",
    action: isAuditAction(action) ? action : "",
    from: DATE.test(from) ? from : "",
    to: DATE.test(to) ? to : "",
  };
}

/** The query string for a set of filters, leaving out the empty ones. */
export function filtersToQuery(filters: AuditFilters): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters))
    if (value) query.set(key, value);
  return query.toString();
}

export function hasActiveFilters(filters: AuditFilters): boolean {
  return Object.values(filters).some(Boolean);
}

export function filterEvents(
  events: readonly AuditEvent[],
  filters: AuditFilters,
): AuditEvent[] {
  return events.filter((event) => {
    if (filters.record && event.recordId !== filters.record) return false;
    if (filters.person && event.actorId !== filters.person) return false;
    if (filters.action && event.action !== filters.action) return false;
    if (filters.from || filters.to) {
      const day = istDateKey(event.at);
      if (filters.from && day < filters.from) return false;
      if (filters.to && day > filters.to) return false;
    }
    return true;
  });
}

/** "Rohit Menon approved VT-0142 v3" */
export function describeEvent(event: AuditEvent): string {
  return `${people[event.actorId].fullName} ${auditActionLabels[event.action]} ${event.recordId} v${event.version}`;
}

export function describeChange({ field, from, to }: FieldChange): string {
  return `${fieldLabels[field]}: ${from} → ${to}`;
}

/**
 * The audit trail as CSV, oldest first like the log itself. Times are given
 * twice: exact UTC for machines, labelled IST for people.
 */
export function auditTrailCsv(events: readonly AuditEvent[]): string {
  const header = [
    "Event ID",
    "Timestamp (UTC)",
    "Time (IST)",
    "Record",
    "Version",
    "Action",
    "User",
    "Role",
    "Reason or comment",
    "Changes",
  ];
  const rows = [...events]
    .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
    .map((event) => {
      const person = people[event.actorId];
      return [
        event.id,
        event.at,
        formatDateTime(event.at),
        event.recordId,
        `v${event.version}`,
        auditActionNames[event.action],
        person.fullName,
        person.title,
        event.reason ?? "",
        event.changes.map(describeChange).join("; "),
      ];
    });
  return toCsv([header, ...rows]);
}

function isPersonId(value: string): value is PersonId {
  return value in people;
}

function isAuditAction(value: string): value is AuditAction {
  return (auditActions as readonly string[]).includes(value);
}
