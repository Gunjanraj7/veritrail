import { people } from "./people";
import {
  canEdit,
  canReview,
  currentVersion,
  diffFields,
  hasErrors,
  previousVersion,
  recordFields,
  validateFields,
} from "./records";
import type {
  AuditEvent,
  DemoData,
  LabRecord,
  PersonId,
  RecordFields,
  RecordVersion,
} from "./types";

/*
 * Every change to the demo data goes through these functions. They're pure:
 * data in, new data out, nothing mutated, no clock or storage access (the
 * caller passes `at`). The store calls them for user actions and the seed
 * replays its history through them, so seeded records obey the same rules.
 */

/** Shown before the approver signs, and stored with the signature. */
export const SIGNATURE_MEANING = "I approve this record as reviewed";

export type WorkflowResult =
  { ok: true; data: DemoData } | { ok: false; error: string };

type Change = { recordId: string; actorId: PersonId; at: string };

export function createRecord(
  data: DemoData,
  { recordId, actorId, at, fields }: Change & { fields: RecordFields },
): WorkflowResult {
  if (findRecord(data, recordId)) return fail(`${recordId} already exists.`);
  if (people[actorId].role !== "scientist")
    return fail("Only scientists create records.");

  const record: LabRecord = {
    id: recordId,
    ownerId: actorId,
    status: "draft",
    versions: [
      {
        version: 1,
        fields,
        createdAt: at,
        submittedAt: null,
        changeReason: null,
      },
    ],
    signature: null,
    createdAt: at,
    updatedAt: at,
  };
  return ok(
    { ...data, records: [...data.records, record] },
    { recordId, version: 1, action: "created", actorId, at },
  );
}

/** Saves a draft. Not audited, and incomplete fields are allowed. */
export function saveDraft(
  data: DemoData,
  { recordId, actorId, at, fields }: Change & { fields: RecordFields },
): WorkflowResult {
  const record = findRecord(data, recordId);
  if (!record) return fail(notFound(recordId));
  if (!canEdit(record, people[actorId])) return fail(CANT_EDIT);

  return ok(
    replaceRecord(data, {
      ...withWorkingVersion(record, fields, at),
      updatedAt: at,
    }),
  );
}

/**
 * Saves and submits in one step, then locks the version. From v2 on, the
 * scientist must change something and say why, so a reviewer is never
 * asked to re-approve an unexplained or identical version.
 */
export function submitRecord(
  data: DemoData,
  {
    recordId,
    actorId,
    at,
    fields,
    changeReason,
  }: Change & { fields: RecordFields; changeReason: string | null },
): WorkflowResult {
  const record = findRecord(data, recordId);
  if (!record) return fail(notFound(recordId));
  if (!canEdit(record, people[actorId])) return fail(CANT_EDIT);
  if (hasErrors(validateFields(fields)))
    return fail("Fix the highlighted fields before submitting.");

  const working = withWorkingVersion(record, fields, at);
  const version = currentVersion(working);
  const previous = previousVersion(working);
  const changes = previous ? diffFields(previous.fields, fields) : [];
  const reason = changeReason?.trim() || null;

  if (previous && changes.length === 0)
    return fail(
      `Nothing has changed since v${previous.version}. Make the requested changes before resubmitting.`,
    );
  if (previous && !reason)
    return fail("Say what you changed and why before resubmitting.");

  const submitted: RecordVersion = {
    ...version,
    submittedAt: at,
    changeReason: previous ? reason : null,
  };
  return ok(
    replaceRecord(data, {
      ...working,
      versions: [...working.versions.slice(0, -1), submitted],
      status: "awaiting-review",
      updatedAt: at,
    }),
    {
      recordId,
      version: version.version,
      action: "submitted",
      actorId,
      at,
      reason: submitted.changeReason,
      changes,
    },
  );
}

export function requestChanges(
  data: DemoData,
  { recordId, actorId, at, comment }: Change & { comment: string },
): WorkflowResult {
  const record = findRecord(data, recordId);
  if (!record) return fail(notFound(recordId));
  if (!canReview(record, people[actorId])) return fail(CANT_REVIEW);
  const reason = comment.trim();
  if (!reason)
    return fail("Add a comment so the scientist knows what to change.");

  return ok(
    replaceRecord(data, {
      ...record,
      status: "changes-requested",
      updatedAt: at,
    }),
    {
      recordId,
      version: currentVersion(record).version,
      action: "changes-requested",
      actorId,
      at,
      reason,
    },
  );
}

/**
 * Approves with an e-signature. The password check is the UI's job (mocked):
 * this function records who signed, when, what the signature means, why,
 * and a fingerprint of the exact version signed.
 */
export function approveRecord(
  data: DemoData,
  { recordId, actorId, at, reason }: Change & { reason: string },
): WorkflowResult {
  const record = findRecord(data, recordId);
  if (!record) return fail(notFound(recordId));
  if (!canReview(record, people[actorId])) return fail(CANT_REVIEW);
  const signatureReason = reason.trim();
  if (!signatureReason) return fail("Give a reason for your signature.");

  const version = currentVersion(record);
  return ok(
    replaceRecord(data, {
      ...record,
      status: "approved",
      signature: {
        signerId: actorId,
        signedAt: at,
        version: version.version,
        meaning: SIGNATURE_MEANING,
        reason: signatureReason,
        hash: signatureHash(
          record.id,
          version,
          actorId,
          at,
          SIGNATURE_MEANING,
          signatureReason,
        ),
      },
      updatedAt: at,
    }),
    {
      recordId,
      version: version.version,
      action: "approved",
      actorId,
      at,
      reason: signatureReason,
    },
  );
}

/**
 * True if the signed version still matches its signature. A version is
 * locked once submitted, so this only fails if saved data was tampered with,
 * which is the point of the check.
 */
export function isSignatureValid(record: LabRecord): boolean {
  const { signature } = record;
  if (!signature) return false;
  const version = record.versions.find((v) => v.version === signature.version);
  if (!version) return false;
  return (
    signature.hash ===
    signatureHash(
      record.id,
      version,
      signature.signerId,
      signature.signedAt,
      signature.meaning,
      signature.reason,
    )
  );
}

/**
 * A mock fingerprint (32-bit FNV-1a). A real system would sign a SHA-256
 * digest with the signer's private key. That's out of scope for a frontend
 * demo, and Web Crypto's async API would make these functions async. This
 * keeps the idea visible: change any signed value and the hash no longer
 * matches.
 */
function signatureHash(
  recordId: string,
  version: RecordVersion,
  signerId: PersonId,
  signedAt: string,
  meaning: string,
  reason: string,
): string {
  // A fixed field order, so the same content always hashes the same way.
  const content = JSON.stringify([
    recordId,
    version.version,
    recordFields.map((field) => version.fields[field]),
    signerId,
    signedAt,
    meaning,
    reason,
  ]);
  let hash = 0x811c9dc5;
  for (let i = 0; i < content.length; i++) {
    hash ^= content.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

const CANT_EDIT =
  "Only the scientist who owns this record can edit it, and only while it's a draft or has changes requested.";
const CANT_REVIEW =
  "Only a reviewer can act on a record that's awaiting review, and never on their own record.";

function notFound(recordId: string): string {
  return `Record ${recordId} doesn't exist.`;
}

function fail(error: string): WorkflowResult {
  return { ok: false, error };
}

type NewEvent = Omit<AuditEvent, "id" | "reason" | "changes"> &
  Partial<Pick<AuditEvent, "reason" | "changes">>;

/** Returns the new data, appending an audit event if the change has one. */
function ok(data: DemoData, event?: NewEvent): WorkflowResult {
  if (!event) return { ok: true, data };
  const auditEvent: AuditEvent = {
    // Events are only ever appended, so the count gives the next number.
    id: `EV-${String(data.events.length + 1).padStart(4, "0")}`,
    reason: null,
    changes: [],
    ...event,
  };
  return { ok: true, data: { ...data, events: [...data.events, auditEvent] } };
}

function findRecord(data: DemoData, recordId: string): LabRecord | undefined {
  return data.records.find((record) => record.id === recordId);
}

function replaceRecord(data: DemoData, record: LabRecord): DemoData {
  return {
    ...data,
    records: data.records.map((r) => (r.id === record.id ? record : r)),
  };
}

/**
 * Puts `fields` into the version being edited. If the current version is
 * already submitted (locked), editing starts the next version instead.
 */
function withWorkingVersion(
  record: LabRecord,
  fields: RecordFields,
  at: string,
): LabRecord {
  const current = currentVersion(record);
  const versions: RecordVersion[] =
    current.submittedAt === null
      ? [...record.versions.slice(0, -1), { ...current, fields }]
      : [
          ...record.versions,
          {
            version: current.version + 1,
            fields,
            createdAt: at,
            submittedAt: null,
            changeReason: null,
          },
        ];
  return { ...record, versions };
}
