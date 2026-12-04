/**
 * Where a record is in its review lifecycle:
 * draft → awaiting-review → (changes-requested → awaiting-review)* → approved.
 * Kebab-case so the same values work in URLs and filters.
 */
export type RecordStatus =
  "draft" | "awaiting-review" | "changes-requested" | "approved";

/** The three views the prototype's "View as" switcher offers. */
export type Role = "scientist" | "reviewer" | "auditor";

export type PersonId = "ananya" | "kabir" | "rohit" | "vikram" | "meera";

export type Person = {
  id: PersonId;
  /** First name, used in running text ("Rohit approved v3"). */
  name: string;
  /** Printed name on signatures and in the audit trail. */
  fullName: string;
  role: Role;
  /** Job title shown next to the name, e.g. "QA Reviewer". */
  title: string;
};

export type MethodId = "dissolution" | "ph" | "moisture" | "assay";

export type TestMethod = {
  id: MethodId;
  /** Fictional method code, e.g. "TM-DIS-014". */
  code: string;
  /** Short name for menus and the audit trail, e.g. "Dissolution". */
  name: string;
  /** Start of a record's title, e.g. "Dissolution test" → "Dissolution test, batch BN-2291". */
  title: string;
  /** Appended to the result as entered: "86" + "%" → "86%". Empty for pH. */
  unit: string;
  /** Most decimal places the method reports. */
  decimals: number;
  /**
   * Values outside this range can't be real (a pH of 70 is a typo), so the
   * form blocks them. This is input validation, not a quality judgement.
   */
  range: { min: number; max: number };
  /**
   * Acceptance criteria. A result outside them is still a valid record and
   * can be submitted, but it's flagged as out of specification: hiding or
   * blocking a failing result is exactly what a regulated lab must never do.
   */
  spec: { min?: number; max?: number; label: string };
  /** Instruments qualified to run this method. */
  instruments: readonly string[];
};

/** What a scientist fills in. Every version of a record has its own copy. */
export type RecordFields = {
  methodId: MethodId;
  batch: string;
  sampleId: string;
  instrument: string;
  /** Null until the scientist enters a result. */
  result: number | null;
  observations: string;
};

export type RecordField = keyof RecordFields;

/**
 * One version of a record. It's editable only while `submittedAt` is null:
 * once submitted it's locked, and later edits start the next version, so
 * every value a reviewer ever saw is kept.
 */
export type RecordVersion = {
  version: number;
  fields: RecordFields;
  createdAt: string;
  submittedAt: string | null;
  /** Why this version differs from the last. Required from v2 on. */
  changeReason: string | null;
};

/** An approver's e-signature, tied to the exact version they approved. */
export type Signature = {
  signerId: PersonId;
  signedAt: string;
  version: number;
  /** What the signature means, stated in plain language. */
  meaning: string;
  reason: string;
  /** Mock fingerprint of what was signed: any later change wouldn't match it. */
  hash: string;
};

export type LabRecord = {
  /** e.g. "VT-0142" */
  id: string;
  ownerId: PersonId;
  status: RecordStatus;
  /** Oldest first: the last one is the current version. */
  versions: RecordVersion[];
  /** Set when the record is approved. */
  signature: Signature | null;
  createdAt: string;
  updatedAt: string;
};

/**
 * Only actions that change a record's meaning or status are audited. Saving
 * a draft isn't: until it's submitted, nobody else has relied on it.
 */
export type AuditAction =
  "created" | "submitted" | "changes-requested" | "approved";

/** One field's before and after, as display text. */
export type FieldChange = {
  field: RecordField;
  from: string;
  to: string;
};

/** One line of the append-only audit trail. */
export type AuditEvent = {
  /** e.g. "EV-0031". Numbered in time order. */
  id: string;
  recordId: string;
  version: number;
  action: AuditAction;
  actorId: PersonId;
  at: string;
  /** The change reason, review comment or signature reason, if the action has one. */
  reason: string | null;
  /** For a resubmission: what changed since the previous version. */
  changes: FieldChange[];
};

/** Everything the prototype saves to localStorage. */
export type DemoData = {
  /** In order of creation. */
  records: LabRecord[];
  /** Oldest first. */
  events: AuditEvent[];
  /** When this copy was seeded: seed timestamps are relative to it. */
  seededAt: string;
};
