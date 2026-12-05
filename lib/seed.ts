import { currentVersion } from "./records";
import { istDaysAgo } from "./time";
import type { DemoData, PersonId, RecordFields } from "./types";
import {
  approveRecord,
  createRecord,
  requestChanges,
  saveDraft,
  submitRecord,
  type WorkflowResult,
} from "./workflow";

/*
 * The demo's starting data, written as each record's history rather than its
 * end state. Replaying the histories through the workflow means every seeded
 * signature, version and audit event is one the prototype itself could have
 * produced. Every person, batch and value here is invented.
 */

/** [days before the reset, "HH:MM" IST]. Seeding never uses today, so no event lands in the future. */
type When = readonly [daysAgo: number, time: string];

type SeedStep =
  | { kind: "create"; at: When; fields: RecordFields }
  | { kind: "save"; at: When; changes: Partial<RecordFields> }
  | {
      kind: "submit";
      at: When;
      changes?: Partial<RecordFields>;
      reason?: string;
    }
  | { kind: "request-changes"; at: When; by: PersonId; comment: string }
  | { kind: "approve"; at: When; by: PersonId; reason: string };

type SeedStory = { id: string; ownerId: PersonId; steps: SeedStep[] };

// Dissolution observations: the hero record (VT-0142) changes these between versions.
const DIS_SETUP = "Six vessels, paddle 50 rpm, 900 mL buffer pH 6.8.";
const DIS_0142_V1 = `${DIS_SETUP} Replicates: 85, 78, 84, 87, 86, 86 (% dissolved at 30 min). Mean 84%.`;
const DIS_0142_V2 = `${DIS_SETUP} Replicates: 85, 88, 84, 87, 86, 86 (% dissolved at 30 min). Mean 86%.`;
const DIS_0142_V3 =
  "Six vessels, paddle 50 rpm, 900 mL buffer pH 6.8, bath at 37.0 °C. Replicates: 85, 88, 84, 87, 86, 86 (% dissolved at 30 min). Mean 86%.";

const stories: SeedStory[] = [
  // Approved first time.
  {
    id: "VT-0133",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [14, "09:12"],
        fields: {
          methodId: "moisture",
          batch: "BN-2276",
          sampleId: "S-2276-01",
          instrument: "KF-01",
          result: 0.31,
          observations:
            "Two determinations: 0.30% and 0.32% w/w. Titrant standardised the same morning.",
        },
      },
      { kind: "submit", at: [14, "11:30"] },
      {
        kind: "approve",
        at: [13, "10:05"],
        by: "rohit",
        reason: "Verified against the titrator printout.",
      },
    ],
  },
  // Approved after one round of changes.
  {
    id: "VT-0134",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [12, "10:20"],
        fields: {
          methodId: "assay",
          batch: "BN-2278",
          sampleId: "S-2278-02",
          instrument: "HPLC-05",
          result: 99.2,
          observations:
            "Two injections: 99.0% and 99.4% of label claim. System suitability passed.",
        },
      },
      { kind: "submit", at: [12, "15:40"] },
      {
        kind: "request-changes",
        at: [11, "09:15"],
        by: "vikram",
        comment:
          "Add the HPLC run ID so the result can be traced to the raw data.",
      },
      {
        kind: "submit",
        at: [11, "13:02"],
        changes: {
          observations:
            "Two injections: 99.0% and 99.4% of label claim. System suitability passed. Run ID R-2278-A.",
        },
        reason: "Added the HPLC run ID.",
      },
      {
        kind: "approve",
        at: [10, "16:45"],
        by: "vikram",
        reason: "Run ID matches the raw data export.",
      },
    ],
  },
  {
    id: "VT-0135",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [10, "08:50"],
        fields: {
          methodId: "ph",
          batch: "BN-2281",
          sampleId: "S-2281-01",
          instrument: "PHM-01",
          result: 7.02,
          observations:
            "Measured at 25.0 °C after a 3-point calibration (pH 4, 7, 10).",
        },
      },
      { kind: "submit", at: [10, "09:35"] },
      {
        kind: "approve",
        at: [9, "14:10"],
        by: "rohit",
        reason: "Calibration log for PHM-01 checked.",
      },
    ],
  },
  // Changes requested: a missing replicate.
  {
    id: "VT-0136",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [8, "09:05"],
        fields: {
          methodId: "dissolution",
          batch: "BN-2285",
          sampleId: "S-2285-01",
          instrument: "DIS-02",
          result: 91,
          observations: `${DIS_SETUP} Replicates: 92, 90, 91, 93, 89 (% dissolved at 30 min). Mean 91%.`,
        },
      },
      { kind: "submit", at: [8, "15:25"] },
      {
        kind: "request-changes",
        at: [7, "11:20"],
        by: "rohit",
        comment:
          "Only five replicate values are listed. Add the sixth vessel's result.",
      },
    ],
  },
  // Awaiting review, after a draft save that the audit trail doesn't log.
  {
    id: "VT-0137",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [7, "10:40"],
        fields: {
          methodId: "moisture",
          batch: "BN-2286",
          sampleId: "S-2286-01",
          instrument: "KF-02",
          result: 0.42,
          observations: "Two determinations: 0.41% and 0.43% w/w.",
        },
      },
      {
        kind: "save",
        at: [7, "12:15"],
        changes: {
          observations:
            "Two determinations: 0.41% and 0.43% w/w. Sample weighed in the dry box.",
        },
      },
      { kind: "submit", at: [6, "10:10"] },
    ],
  },
  // Out of specification: recorded and submitted, then sent back for the investigation number.
  {
    id: "VT-0138",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [6, "11:00"],
        fields: {
          methodId: "assay",
          batch: "BN-2287",
          sampleId: "S-2287-01",
          instrument: "HPLC-07",
          result: 94.1,
          observations:
            "Two injections: 94.0% and 94.2% of label claim. Below specification; supervisor informed.",
        },
      },
      { kind: "submit", at: [6, "16:30"] },
      {
        kind: "request-changes",
        at: [5, "15:30"],
        by: "vikram",
        comment:
          "This result is out of specification. Add the OOS investigation number before resubmitting.",
      },
    ],
  },
  // Two rounds of changes, from two reviewers.
  {
    id: "VT-0139",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [6, "13:45"],
        fields: {
          methodId: "ph",
          batch: "BN-2288",
          sampleId: "S-2288-01",
          instrument: "PHM-04",
          result: 6.91,
          observations: "3-point calibration (pH 4, 7, 10) before measuring.",
        },
      },
      { kind: "submit", at: [6, "14:30"] },
      {
        kind: "request-changes",
        at: [5, "10:05"],
        by: "rohit",
        comment:
          "The sample temperature isn't recorded. pH depends on temperature, so please add it.",
      },
      {
        kind: "submit",
        at: [4, "11:40"],
        changes: {
          observations:
            "Measured at 25.0 °C after a 3-point calibration (pH 4, 7, 10).",
        },
        reason: "Added the sample temperature.",
      },
      {
        kind: "request-changes",
        at: [3, "16:15"],
        by: "vikram",
        comment:
          "PHM-04 was away for calibration on this date. Confirm which meter you used.",
      },
    ],
  },
  {
    id: "VT-0140",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [5, "08:45"],
        fields: {
          methodId: "dissolution",
          batch: "BN-2289",
          sampleId: "S-2289-01",
          instrument: "DIS-03",
          result: 88,
          observations: `${DIS_SETUP} Replicates: 87, 89, 88, 90, 86, 88 (% dissolved at 30 min). Mean 88%.`,
        },
      },
      { kind: "submit", at: [2, "11:05"] },
    ],
  },
  // Awaiting review at v2.
  {
    id: "VT-0141",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [5, "09:10"],
        fields: {
          methodId: "assay",
          batch: "BN-2290",
          sampleId: "S-2290-01",
          instrument: "HPLC-05",
          result: 101.3,
          observations: "Two injections: 101.1% and 101.5% of label claim.",
        },
      },
      { kind: "submit", at: [4, "14:20"] },
      {
        kind: "request-changes",
        at: [3, "09:40"],
        by: "rohit",
        comment:
          "System suitability isn't mentioned. Confirm it passed before this run.",
      },
      {
        kind: "submit",
        at: [1, "10:25"],
        changes: {
          observations:
            "Two injections: 101.1% and 101.5% of label claim. System suitability passed (RSD 0.4%).",
        },
        reason: "Confirmed system suitability and added the RSD.",
      },
    ],
  },
  // The hero record: awaiting review at v3. Since v2, the instrument and
  // observations changed, which is what the reviewer's diff will show.
  {
    id: "VT-0142",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [5, "09:30"],
        fields: {
          methodId: "dissolution",
          batch: "BN-2291",
          sampleId: "S-2291-03",
          instrument: "DIS-02",
          result: 84,
          observations: DIS_0142_V1,
        },
      },
      { kind: "submit", at: [5, "16:10"] },
      {
        kind: "request-changes",
        at: [4, "11:00"],
        by: "rohit",
        comment: "Replicate 2 doesn't match the raw data printout.",
      },
      {
        kind: "submit",
        at: [3, "10:30"],
        changes: { result: 86, observations: DIS_0142_V2 },
        reason: "Corrected a transcription error in replicate 2.",
      },
      {
        kind: "request-changes",
        at: [2, "15:20"],
        by: "rohit",
        comment:
          "The printout shows this run on DIS-03, not DIS-02. Correct the instrument and add the bath temperature.",
      },
      {
        kind: "submit",
        at: [1, "14:02"],
        changes: { instrument: "DIS-03", observations: DIS_0142_V3 },
        reason:
          "Corrected the instrument to DIS-03 and added the bath temperature.",
      },
    ],
  },
  // An incomplete draft (no result yet): the scientist's flow starts here.
  {
    id: "VT-0143",
    ownerId: "ananya",
    steps: [
      {
        kind: "create",
        at: [2, "10:15"],
        fields: {
          methodId: "ph",
          batch: "BN-2292",
          sampleId: "S-2292-01",
          instrument: "PHM-01",
          result: null,
          observations: "",
        },
      },
      {
        kind: "save",
        at: [1, "09:50"],
        changes: { observations: "3-point calibration (pH 4, 7, 10) done." },
      },
    ],
  },
  {
    id: "VT-0144",
    ownerId: "kabir",
    steps: [
      {
        kind: "create",
        at: [1, "15:30"],
        fields: {
          methodId: "moisture",
          batch: "BN-2293",
          sampleId: "S-2293-01",
          instrument: "KF-01",
          result: 0.27,
          observations: "Two determinations: 0.26% and 0.28% w/w.",
        },
      },
    ],
  },
];

/** Every seeded record ID, so record pages can be built ahead of time. */
export const seedRecordIds: readonly string[] = stories.map(
  (story) => story.id,
);

/**
 * Builds a fresh copy of the demo data with times relative to `now`. All
 * stories' steps run in one timeline, oldest first, so audit event numbers
 * follow the clock, as in a real append-only log.
 */
export function createSeed(now: Date): DemoData {
  const timeline = stories.flatMap((story) => {
    const steps = story.steps.map((step) => ({
      story,
      step,
      at: istDaysAgo(now, step.at[0], step.at[1]),
    }));
    // ISO strings in the same format sort in time order.
    steps.forEach(({ at }, i) => {
      if (i > 0 && at <= steps[i - 1].at)
        throw new Error(`Seed story ${story.id} has steps out of order.`);
    });
    return steps;
  });
  // Array sort is stable, so steps at the same instant keep their order.
  timeline.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));

  const empty: DemoData = {
    records: [],
    events: [],
    seededAt: now.toISOString(),
  };
  return timeline.reduce(
    (data, { story, step, at }) =>
      expectOk(applyStep(data, story, step, at), story.id),
    empty,
  );
}

function applyStep(
  data: DemoData,
  story: SeedStory,
  step: SeedStep,
  at: string,
): WorkflowResult {
  const recordId = story.id;
  if (step.kind === "create")
    return createRecord(data, {
      recordId,
      actorId: story.ownerId,
      at,
      fields: step.fields,
    });

  const record = data.records.find((r) => r.id === recordId);
  if (!record) return { ok: false, error: "the record isn't created yet" };
  const fields = currentVersion(record).fields;

  switch (step.kind) {
    case "save":
      return saveDraft(data, {
        recordId,
        actorId: story.ownerId,
        at,
        fields: { ...fields, ...step.changes },
      });
    case "submit":
      return submitRecord(data, {
        recordId,
        actorId: story.ownerId,
        at,
        fields: { ...fields, ...step.changes },
        changeReason: step.reason ?? null,
      });
    case "request-changes":
      return requestChanges(data, {
        recordId,
        actorId: step.by,
        at,
        comment: step.comment,
      });
    case "approve":
      return approveRecord(data, {
        recordId,
        actorId: step.by,
        at,
        reason: step.reason,
      });
  }
}

// A story that breaks a workflow rule is a bug in the seed: fail loudly
// rather than ship a demo with impossible history.
function expectOk(result: WorkflowResult, recordId: string): DemoData {
  if (!result.ok)
    throw new Error(`Seed story ${recordId} failed: ${result.error}`);
  return result.data;
}
