import { methods } from "./methods";
import { people } from "./people";
import type {
  AuditAction,
  AuditEvent,
  FieldChange,
  LabRecord,
  Person,
  RecordField,
  RecordFields,
  RecordVersion,
} from "./types";

export const fieldLabels: Record<RecordField, string> = {
  methodId: "Test method",
  batch: "Batch",
  sampleId: "Sample ID",
  instrument: "Instrument",
  result: "Result",
  observations: "Observations",
};

/** Field order for forms, diffs and exports. */
export const recordFields: readonly RecordField[] = [
  "methodId",
  "batch",
  "sampleId",
  "instrument",
  "result",
  "observations",
];

export const OBSERVATIONS_MAX_LENGTH = 1000;

export function currentVersion(record: LabRecord): RecordVersion {
  // A record is always created with v1, so the list is never empty.
  return record.versions[record.versions.length - 1];
}

/** The version before the current one: what a reviewer compares against. */
export function previousVersion(record: LabRecord): RecordVersion | null {
  return record.versions.length > 1
    ? record.versions[record.versions.length - 2]
    : null;
}

export function recordTitle(fields: RecordFields): string {
  return `${methods[fields.methodId].title}, batch ${fields.batch || "not set"}`;
}

/** The result exactly as entered, never rounded: display mustn't alter data. */
export function formatResult(fields: RecordFields): string {
  if (fields.result === null) return "—";
  return `${fields.result}${methods[fields.methodId].unit}`;
}

/** One field as display text, for diffs, the audit trail and CSV export. */
export function fieldToText(field: RecordField, fields: RecordFields): string {
  switch (field) {
    case "methodId": {
      const method = methods[fields.methodId];
      return `${method.name} (${method.code})`;
    }
    case "result":
      return formatResult(fields);
    default:
      return fields[field].trim() || "—";
  }
}

/** Fields whose display text differs between two versions, in form order. */
export function diffFields(
  before: RecordFields,
  after: RecordFields,
): FieldChange[] {
  return recordFields.flatMap((field) => {
    const from = fieldToText(field, before);
    const to = fieldToText(field, after);
    return from === to ? [] : [{ field, from, to }];
  });
}

export type FieldErrors = Partial<Record<RecordField, string>>;

/**
 * What must be true before a record can be submitted. Drafts may be
 * incomplete, so this runs on submit (and inline in the form), not on save.
 * Messages say how to fix the problem, not just that there is one.
 */
export function validateFields(fields: RecordFields): FieldErrors {
  const method = methods[fields.methodId];
  const errors: FieldErrors = {};

  const batch = fields.batch.trim();
  if (!batch) errors.batch = "Enter the batch number.";
  else if (!/^BN-\d{4}$/.test(batch))
    errors.batch = "Use BN- followed by 4 digits, for example BN-2291.";

  const sampleId = fields.sampleId.trim();
  if (!sampleId) errors.sampleId = "Enter the sample ID.";
  else if (!/^S-\d{4}-\d{2}$/.test(sampleId))
    errors.sampleId = "Use the format S-0000-00, for example S-2291-03.";

  if (!fields.instrument) errors.instrument = "Choose the instrument you used.";
  else if (!method.instruments.includes(fields.instrument))
    errors.instrument = `Choose an instrument qualified for ${method.name}.`;

  const { result } = fields;
  const { min, max } = method.range;
  if (result === null) errors.result = "Enter the result.";
  else if (!Number.isFinite(result) || result < min || result > max)
    errors.result = `Enter a value between ${min} and ${max}${method.unit}.`;
  else if (decimalPlaces(result) > method.decimals)
    errors.result =
      method.decimals === 0
        ? "Enter a whole number."
        : `Use at most ${method.decimals} decimal places.`;

  if (fields.observations.length > OBSERVATIONS_MAX_LENGTH)
    errors.observations = `Keep observations under ${OBSERVATIONS_MAX_LENGTH.toLocaleString("en-GB")} characters.`;

  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

function decimalPlaces(value: number): number {
  // Read the digits from the string: multiplying floats to test this fails
  // for values like 0.29 (0.29 * 100 = 28.999999999999996).
  return value.toString().split(".")[1]?.length ?? 0;
}

export type SpecStatus = "pending" | "within-spec" | "out-of-spec";

/** A warning, not an error: an out-of-spec result can still be submitted. */
export function specStatus(fields: RecordFields): SpecStatus {
  if (fields.result === null) return "pending";
  const { min, max } = methods[fields.methodId].spec;
  const tooLow = min !== undefined && fields.result < min;
  const tooHigh = max !== undefined && fields.result > max;
  return tooLow || tooHigh ? "out-of-spec" : "within-spec";
}

/** Only the scientist who owns a record edits it, and only before it's in review. */
export function canEdit(record: LabRecord, person: Person): boolean {
  return (
    person.role === "scientist" &&
    record.ownerId === person.id &&
    (record.status === "draft" || record.status === "changes-requested")
  );
}

/** Reviewers review records awaiting review, and never their own work. */
export function canReview(record: LabRecord, person: Person): boolean {
  return (
    person.role === "reviewer" &&
    record.status === "awaiting-review" &&
    record.ownerId !== person.id
  );
}

/** Verb phrases for sentences like "Rohit requested changes to VT-0142 v2". */
export const auditActionLabels: Record<AuditAction, string> = {
  created: "created",
  submitted: "submitted",
  "changes-requested": "requested changes to",
  approved: "approved",
};

/**
 * Where a record stands and who has it, from the viewer's point of view.
 * Shown in the queue so nobody has to guess why a record is stuck.
 */
export function nextStep(record: LabRecord, viewer: Person): string {
  const owner = people[record.ownerId];
  const isOwner = viewer.id === owner.id;
  const { version } = currentVersion(record);
  switch (record.status) {
    case "draft":
      return isOwner ? "Complete and submit" : `Draft with ${owner.name}`;
    case "awaiting-review":
      return canReview(record, viewer)
        ? `Review v${version}`
        : "Waiting for QA review";
    case "changes-requested":
      return isOwner
        ? "Make the requested changes"
        : `With ${owner.name} for changes`;
    case "approved":
      return record.signature
        ? `Approved by ${people[record.signature.signerId].name}`
        : "Approved";
  }
}

/** A record's most recent event of one kind, e.g. the last change request. */
export function latestEvent(
  events: readonly AuditEvent[],
  recordId: string,
  action: AuditAction,
): AuditEvent | undefined {
  return events.findLast(
    (event) => event.recordId === recordId && event.action === action,
  );
}
