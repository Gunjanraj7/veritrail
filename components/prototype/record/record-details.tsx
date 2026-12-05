import { CircleCheck } from "lucide-react";

import { methods } from "@/lib/methods";
import { currentVersion, formatResult, specStatus } from "@/lib/records";
import { formatDateTime } from "@/lib/time";
import type { LabRecord } from "@/lib/types";

import { SpecFlag } from "../spec-flag";

/** The current version's values, as submitted (or as saved, for a draft). */
export function RecordDetails({ record }: { record: LabRecord }) {
  const version = currentVersion(record);
  const { fields } = version;
  const method = methods[fields.methodId];
  const spec = specStatus(fields);

  return (
    <section aria-labelledby="details-heading">
      <h2 id="details-heading" className="type-h3">
        Details
      </h2>
      <p className="mt-1 type-body-sm text-muted">
        v{version.version} ·{" "}
        {version.submittedAt
          ? `submitted ${formatDateTime(version.submittedAt)}`
          : `draft, last saved ${formatDateTime(record.updatedAt)}`}
      </p>
      <dl className="mt-6 grid gap-x-6 gap-y-4 rounded-lg border border-line bg-surface p-6 type-body-sm sm:grid-cols-[12rem_1fr]">
        <dt className="text-muted">Test method</dt>
        <dd>
          {method.name}{" "}
          <span className="type-mono text-muted">{method.code}</span>
        </dd>
        <dt className="text-muted">Batch</dt>
        <dd className="type-mono">{fields.batch || "—"}</dd>
        <dt className="text-muted">Sample ID</dt>
        <dd className="type-mono">{fields.sampleId || "—"}</dd>
        <dt className="text-muted">Instrument</dt>
        <dd className="type-mono">{fields.instrument || "—"}</dd>
        <dt className="text-muted">Result</dt>
        <dd className="flex flex-col gap-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="type-mono">{formatResult(fields)}</span>
            {spec === "within-spec" && (
              <span className="inline-flex items-center gap-1 text-success">
                <CircleCheck aria-hidden="true" className="size-4" />
                Within specification
              </span>
            )}
            <SpecFlag fields={fields} />
          </span>
          <span className="text-muted">Specification: {method.spec.label}</span>
        </dd>
        <dt className="text-muted">Observations</dt>
        <dd className="whitespace-pre-wrap">{fields.observations || "—"}</dd>
        {version.changeReason && (
          <>
            <dt className="text-muted">Reason for v{version.version}</dt>
            <dd>{version.changeReason}</dd>
          </>
        )}
      </dl>
    </section>
  );
}
