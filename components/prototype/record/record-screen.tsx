"use client";

import { ArrowLeft, Lock } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Alert } from "@/components/ui/alert";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TextLink } from "@/components/ui/text-link";
import { methods } from "@/lib/methods";
import { people } from "@/lib/people";
import {
  canEdit,
  canReview,
  currentVersion,
  formatResult,
  latestEvent,
  previousVersion,
  recordTitle,
  specStatus,
} from "@/lib/records";
import { formatDateTime } from "@/lib/time";
import type { LabRecord, Person } from "@/lib/types";
import { useDemoData, useIsCompact, usePersona } from "@/lib/use-demo";

import { DemoLoading, PrototypeMain } from "../prototype-main";
import { SpecFlag } from "../spec-flag";
import { RecordDetails } from "./record-details";
import { RecordForm } from "./record-form";
import { RecordHistory } from "./record-history";
import { RequestChangesDialog } from "./request-changes-dialog";
import { SignatureDialog } from "./signature-dialog";
import { SignatureStamp } from "./signature-stamp";
import { VersionDiff } from "./version-diff";

type TabValue = "edit" | "changes" | "details" | "history";

export function RecordScreen({ recordId }: { recordId: string }) {
  const data = useDemoData();
  const persona = usePersona();
  const compact = useIsCompact();
  const [notice, setNotice] = useState("");
  const noticeBanner = useRef<HTMLDivElement>(null);

  /*
   * After approving or sending back, the record is no longer reviewable, so
   * the dialog and the button that opened it are gone, and Radix has nowhere
   * to return focus: it would fall to <body>. Render the confirmation now and
   * move focus to it, which also has screen readers read it out.
   */
  function handleActionDone(message: string) {
    flushSync(() => setNotice(message));
    noticeBanner.current?.focus();
  }

  if (!data) return <DemoLoading />;
  const record = data.records.find((r) => r.id === recordId);
  if (!record) return <RecordNotFound recordId={recordId} />;

  const current = currentVersion(record);
  const previous = previousVersion(record);
  const owner = people[record.ownerId];
  // On a small screen everything is read-only; the reason says so.
  const editable = canEdit(record, persona) && !compact;
  const reviewable = canReview(record, persona) && !compact;
  const outOfSpec = specStatus(current.fields) === "out-of-spec";
  const changeRequest =
    record.status === "changes-requested"
      ? latestEvent(data.events, record.id, "changes-requested")
      : undefined;

  // Scientists land on the form; everyone else on what changed, if anything did.
  const tabs: { value: TabValue; label: string }[] = [
    ...(editable ? [{ value: "edit" as const, label: "Edit record" }] : []),
    ...(previous
      ? [
          {
            value: "changes" as const,
            label: `Changes since v${previous.version}`,
          },
        ]
      : []),
    ...(editable ? [] : [{ value: "details" as const, label: "Details" }]),
    { value: "history", label: "History" },
  ];

  return (
    <PrototypeMain>
      <TextLink
        href="/app/queue"
        tone="ink"
        className="inline-flex items-center gap-1.5 type-body-sm"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        My queue
      </TextLink>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="type-eyebrow text-muted">
            {record.id} · v{current.version}
            {current.submittedAt ? "" : " draft"}
          </p>
          <h1 className="mt-2 type-h2">{recordTitle(current.fields)}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 type-body-sm text-muted">
            <StatusBadge status={record.status} />
            <SpecFlag fields={current.fields} />
            <span>
              Owner: <span className="text-ink">{owner.fullName}</span>
            </span>
            <span>
              Last change:{" "}
              <span className="type-mono">
                {formatDateTime(record.updatedAt)}
              </span>
            </span>
          </div>
        </div>
        {reviewable ? (
          <div className="flex flex-wrap gap-3">
            <RequestChangesDialog record={record} onDone={handleActionDone} />
            <SignatureDialog record={record} onDone={handleActionDone} />
          </div>
        ) : (
          !editable && (
            <p className="flex max-w-xs items-start gap-2 type-body-sm text-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {compact &&
              (canEdit(record, persona) || canReview(record, persona))
                ? "Read-only on a small screen: open this record on a laptop to edit or review it."
                : readOnlyReason(record, persona)}
            </p>
          )
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 empty:hidden">
        {notice !== "" && (
          <Alert ref={noticeBanner} tabIndex={-1} tone="success" title="Done">
            {notice}
          </Alert>
        )}
        {changeRequest && (
          <Alert
            tone="danger"
            title={`${people[changeRequest.actorId].name} requested changes to v${changeRequest.version}`}
          >
            <p>“{changeRequest.reason}”</p>
            <p className="type-caption text-muted">
              {formatDateTime(changeRequest.at)}
              {editable &&
                " · Edit the record below, then resubmit with a reason."}
            </p>
          </Alert>
        )}
        {record.status === "awaiting-review" && persona.id === owner.id && (
          <Alert title="Waiting for QA review">
            Submitted{" "}
            {current.submittedAt && formatDateTime(current.submittedAt)}. You
            can’t edit it while it’s in review.
          </Alert>
        )}
        {record.signature && (
          // A notice only appears after an action here, so a stamp with one was just signed.
          <SignatureStamp
            record={record}
            signature={record.signature}
            settle={notice !== ""}
          />
        )}
        {outOfSpec && !editable && (
          <Alert tone="warning" title="Out of specification">
            {formatResult(current.fields)} is outside{" "}
            {methods[current.fields.methodId].spec.label}.
          </Alert>
        )}
      </div>

      {/* Keyed so a new role or status starts on that view's first tab. */}
      <Tabs
        key={`${persona.role}-${record.status}-${compact}`}
        defaultValue={tabs[0].value}
        className="mt-8"
      >
        <TabsList aria-label="Record sections">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {editable && (
          <TabsContent value="edit">
            <RecordForm record={record} />
          </TabsContent>
        )}
        {previous && (
          <TabsContent value="changes">
            <VersionDiff
              key={current.version}
              record={record}
              events={data.events}
            />
          </TabsContent>
        )}
        {!editable && (
          <TabsContent value="details">
            <RecordDetails record={record} />
          </TabsContent>
        )}
        <TabsContent value="history">
          <RecordHistory record={record} events={data.events} />
        </TabsContent>
      </Tabs>
    </PrototypeMain>
  );
}

/** Says why there's nothing to do here, instead of just hiding the buttons. */
function readOnlyReason(record: LabRecord, viewer: Person): string {
  const owner = people[record.ownerId];
  if (viewer.role === "auditor")
    return "Read-only: auditors can see everything but change nothing.";
  if (viewer.role === "scientist") {
    if (viewer.id !== owner.id)
      return `Read-only: only ${owner.name} can edit this record.`;
    return record.status === "approved"
      ? "Locked: approved records can’t be edited."
      : "Locked while it’s in review.";
  }
  switch (record.status) {
    case "draft":
      return "Nothing to review yet: it’s still a draft.";
    case "changes-requested":
      return `Waiting for ${owner.name} to make the requested changes.`;
    case "approved":
      return "Approved: no further review needed.";
    case "awaiting-review":
      return "You can’t review your own record.";
  }
}

function RecordNotFound({ recordId }: { recordId: string }) {
  return (
    <PrototypeMain>
      <h1 className="type-h2">Record not found</h1>
      <p className="mt-2 type-body text-muted">
        There’s no record called{" "}
        <span className="type-mono text-ink">{recordId}</span> in this demo.
      </p>
      <TextLink href="/app/queue" className="mt-6 inline-flex type-body-sm">
        Back to my queue
      </TextLink>
    </PrototypeMain>
  );
}
