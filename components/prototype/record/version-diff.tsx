import { ChevronRight, Columns2, Rows3 } from "lucide-react";
import { Fragment, useState } from "react";

import { Field } from "@/components/ui/field";
import {
  SegmentedControl,
  type SegmentedOption,
} from "@/components/ui/segmented-control";
import { Select } from "@/components/ui/select";
import { Table, TableCaption } from "@/components/ui/table";
import { people } from "@/lib/people";
import {
  currentVersion,
  diffFields,
  fieldLabels,
  fieldToText,
  recordFields,
} from "@/lib/records";
import { formatDateTime } from "@/lib/time";
import type { AuditEvent, FieldChange, LabRecord } from "@/lib/types";
import { useMediaQuery } from "@/lib/use-demo";

import { TextDiff } from "../text-diff";

type Layout = "side-by-side" | "inline";

const layoutOptions: SegmentedOption<Layout>[] = [
  { value: "side-by-side", label: "Side by side", icon: Columns2 },
  { value: "inline", label: "Inline", icon: Rows3 },
];

const listFormat = new Intl.ListFormat("en-GB", { type: "conjunction" });

/**
 * "What changed since the last version?" — the reviewer's core question,
 * answered without re-reading the whole record. Only changed fields are
 * shown; the rest fold away. Side by side suits wide screens (before and
 * after line up); inline suits narrow ones (one column, nothing squeezed).
 */
export function VersionDiff({
  record,
  events,
}: {
  record: LabRecord;
  events: readonly AuditEvent[];
}) {
  const current = currentVersion(record);
  // Newest first: the previous version is the usual comparison.
  const earlier = record.versions.slice(0, -1).reverse();
  const [baseVersion, setBaseVersion] = useState(earlier[0].version);
  const wide = useMediaQuery("(min-width: 1024px)");
  // Follows the screen width until the reviewer picks a layout themselves.
  const [chosenLayout, setChosenLayout] = useState<Layout | null>(null);
  const layout = chosenLayout ?? (wide ? "side-by-side" : "inline");

  const base = earlier.find((v) => v.version === baseVersion) ?? earlier[0];
  const changes = diffFields(base.fields, current.fields);
  const unchanged = recordFields.filter(
    (field) => !changes.some((change) => change.field === field),
  );
  const beforeLabel = `v${base.version}`;
  const afterLabel = `v${current.version}${current.submittedAt ? "" : " (draft)"}`;

  // Pair the reviewer's request with the scientist's answer to it.
  const request =
    base.version === current.version - 1
      ? events.findLast(
          (e) =>
            e.recordId === record.id &&
            e.action === "changes-requested" &&
            e.version === base.version,
        )
      : undefined;

  return (
    <section aria-labelledby="changes-heading" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="changes-heading" className="type-h3">
            Changes since {beforeLabel}
          </h2>
          <p className="mt-1 type-body-sm text-muted">
            {changes.length === 0
              ? `Nothing has changed between ${beforeLabel} and ${afterLabel} yet.`
              : `${changes.length} of ${recordFields.length} fields changed: ${listFormat.format(
                  changes.map((c) => fieldLabels[c.field]),
                )}.`}
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          {earlier.length > 1 && (
            <Field label="Compare with" className="w-40">
              <Select
                value={String(base.version)}
                onChange={(e) => setBaseVersion(Number(e.target.value))}
              >
                {earlier.map((v) => (
                  <option key={v.version} value={v.version}>
                    v{v.version}
                    {v.version === current.version - 1 ? " (previous)" : ""}
                  </option>
                ))}
              </Select>
            </Field>
          )}
          <SegmentedControl
            label="Layout"
            options={layoutOptions}
            value={layout}
            onValueChange={setChosenLayout}
          />
        </div>
      </div>

      {(request || current.changeReason) && (
        <div className="grid gap-4 md:grid-cols-2">
          {request && (
            <Quote
              caption={`${people[request.actorId].name} asked, on ${beforeLabel} · ${formatDateTime(request.at)}`}
              text={request.reason ?? ""}
            />
          )}
          {current.changeReason && (
            <Quote
              caption={`${people[record.ownerId].name}’s reason for ${afterLabel}`}
              text={current.changeReason}
            />
          )}
        </div>
      )}

      {changes.length > 0 &&
        (layout === "side-by-side" ? (
          <SideBySide
            changes={changes}
            beforeLabel={beforeLabel}
            afterLabel={afterLabel}
          />
        ) : (
          <Inline changes={changes} />
        ))}

      {unchanged.length > 0 && (
        <details className="group rounded-lg border border-line bg-surface">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-4 py-3 type-label [&::-webkit-details-marker]:hidden">
            <ChevronRight
              aria-hidden="true"
              className="size-4 text-muted transition-transform group-open:rotate-90"
            />
            {unchanged.length} unchanged{" "}
            {unchanged.length === 1 ? "field" : "fields"}
          </summary>
          <dl className="grid gap-x-6 gap-y-3 border-t border-line px-4 py-4 type-body-sm sm:grid-cols-[10rem_1fr]">
            {unchanged.map((field) => (
              <Fragment key={field}>
                <dt className="text-muted">{fieldLabels[field]}</dt>
                <dd className="whitespace-pre-wrap">
                  {fieldToText(field, current.fields)}
                </dd>
              </Fragment>
            ))}
          </dl>
        </details>
      )}
    </section>
  );
}

function Quote({ caption, text }: { caption: string; text: string }) {
  return (
    <figure className="rounded-lg border border-line bg-surface p-4">
      <figcaption className="type-caption text-muted">{caption}</figcaption>
      <blockquote className="mt-1 type-body-sm">“{text}”</blockquote>
    </figure>
  );
}

function granularityFor(change: FieldChange) {
  // Free text gets word-level highlights; IDs and values change as a whole.
  return change.field === "observations" ? "words" : "whole";
}

function SideBySide({
  changes,
  beforeLabel,
  afterLabel,
}: {
  changes: FieldChange[];
  beforeLabel: string;
  afterLabel: string;
}) {
  return (
    <Table label="Changed fields">
      <TableCaption srOnly>
        Changed fields: {beforeLabel} before, {afterLabel} after
      </TableCaption>
      <thead className="border-b border-line bg-surface-muted">
        <tr>
          <th
            scope="col"
            className="w-40 px-4 py-3 type-caption font-medium text-muted"
          >
            Field
          </th>
          <th
            scope="col"
            className="px-4 py-3 type-caption font-medium text-muted"
          >
            {beforeLabel} (before)
          </th>
          <th
            scope="col"
            className="px-4 py-3 type-caption font-medium text-muted"
          >
            {afterLabel} (after)
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {changes.map((change) => (
          <tr key={change.field} className="align-top">
            <th scope="row" className="px-4 py-3 type-label">
              {fieldLabels[change.field]}
            </th>
            <td className="px-4 py-3 leading-6">
              <TextDiff
                before={change.from}
                after={change.to}
                show="before"
                granularity={granularityFor(change)}
              />
            </td>
            <td className="px-4 py-3 leading-6">
              <TextDiff
                before={change.from}
                after={change.to}
                show="after"
                granularity={granularityFor(change)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

function Inline({ changes }: { changes: FieldChange[] }) {
  return (
    <dl className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface">
      {changes.map((change) => (
        <div
          key={change.field}
          className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-6"
        >
          <dt className="type-label">{fieldLabels[change.field]}</dt>
          <dd className="type-body-sm leading-6">
            <TextDiff
              before={change.from}
              after={change.to}
              show="inline"
              granularity={granularityFor(change)}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
