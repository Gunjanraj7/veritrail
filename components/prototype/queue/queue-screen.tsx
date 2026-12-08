"use client";

import { Compass, History, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

import { Alert } from "@/components/ui/alert";
import { Button, IconButton } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { canEdit, canReview } from "@/lib/records";
import { useDemoStore } from "@/lib/store";
import type { LabRecord, Person } from "@/lib/types";
import { useDemoData, useIsCompact, usePersona } from "@/lib/use-demo";

import { GuidedTour } from "../guided-tour";
import { DemoLoading, PrototypeMain } from "../prototype-main";
import { RecordTable } from "./record-table";

// The record the tour points at: the hero of the review flow.
const TOUR_RECORD_ID = "VT-0142";

export function QueueScreen() {
  const data = useDemoData();
  const persona = usePersona();
  // The tour points at controls a small screen hides or squeezes.
  const compact = useIsCompact();
  const tourSeen = useDemoStore((state) => state.tourSeen);
  const setTourSeen = useDemoStore((state) => state.setTourSeen);
  const searchParams = useSearchParams();
  const router = useRouter();
  const tourButton = useRef<HTMLButtonElement>(null);

  if (!data) return <DemoLoading />;

  const submittedId = searchParams.get("submitted");
  const submitted = data.records.find((r) => r.id === submittedId);

  // Longest-waiting first, so nothing sits at the bottom forever.
  const needsAction = data.records
    .filter((r) => canEdit(r, persona) || canReview(r, persona))
    .sort((a, b) => compare(a.updatedAt, b.updatedAt));
  // Most recent activity first.
  const allRecords = [...data.records].sort((a, b) =>
    compare(b.updatedAt, a.updatedAt),
  );
  // After submitting, show the record where it now lives: under All records.
  const defaultTab = submitted || needsAction.length === 0 ? "all" : "action";

  function finishTour() {
    setTourSeen(true);
    tourButton.current?.focus();
  }

  return (
    <PrototypeMain>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="type-h2">My queue</h1>
          <p className="mt-2 type-body text-muted">
            {summary(persona, needsAction, data.records.length)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {persona.role === "auditor" && (
            <Link href="/app/audit" className={buttonStyles()}>
              <History aria-hidden="true" />
              Open the audit trail
            </Link>
          )}
          {!compact && (
            <Button
              ref={tourButton}
              variant="ghost"
              onClick={() => setTourSeen(false)}
            >
              <Compass aria-hidden="true" />
              Take the tour
            </Button>
          )}
        </div>
      </div>

      {submitted && (
        <Alert
          tone="success"
          role="status"
          className="mt-6"
          title={`${submitted.id} submitted for review`}
          action={
            <IconButton
              label="Dismiss"
              size="sm"
              onClick={() => router.replace("/app/queue", { scroll: false })}
            >
              <X aria-hidden="true" />
            </IconButton>
          }
        >
          It’s now waiting for QA review, and you can’t edit it unless a
          reviewer sends it back. It’s highlighted below.
        </Alert>
      )}

      {persona.role === "auditor" ? (
        <RecordTable
          records={allRecords}
          viewer={persona}
          caption="All records, most recent activity first"
          tourRecordId={TOUR_RECORD_ID}
          className="mt-8"
        />
      ) : (
        // Keyed by role and notice, so switching either picks a fresh default tab.
        <Tabs
          key={`${persona.id}-${submittedId}`}
          defaultValue={defaultTab}
          className="mt-8"
        >
          <TabsList aria-label="Queue">
            <TabsTrigger value="action">
              Needs my action{" "}
              <span className="type-mono text-muted">{needsAction.length}</span>
            </TabsTrigger>
            <TabsTrigger value="all">
              All records{" "}
              <span className="type-mono text-muted">
                {data.records.length}
              </span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="action">
            {needsAction.length > 0 ? (
              <RecordTable
                records={needsAction}
                viewer={persona}
                caption="Records that need your action, longest waiting first"
                tourRecordId={TOUR_RECORD_ID}
              />
            ) : (
              <Alert tone="success" title="Nothing needs your action">
                {persona.role === "reviewer"
                  ? "No records are waiting for review."
                  : "None of your records are drafts or sent back."}{" "}
                Everything else is under All records.
              </Alert>
            )}
          </TabsContent>
          <TabsContent value="all">
            <RecordTable
              records={allRecords}
              viewer={persona}
              caption="All records, most recent activity first"
              highlightId={submitted?.id}
              tourRecordId={TOUR_RECORD_ID}
            />
          </TabsContent>
        </Tabs>
      )}

      {!tourSeen && !compact && <GuidedTour onFinish={finishTour} />}
    </PrototypeMain>
  );
}

function summary(
  persona: Person,
  needsAction: readonly LabRecord[],
  total: number,
): string {
  const n = needsAction.length;
  switch (persona.role) {
    case "reviewer":
      return n === 0
        ? `${persona.name}, nothing is waiting for your review.`
        : `${persona.name}, ${n} ${n === 1 ? "record is" : "records are"} waiting for your review.`;
    case "scientist":
      return n === 0
        ? `${persona.name}, none of your records need your attention.`
        : `${persona.name}, ${n} of your records ${n === 1 ? "needs" : "need"} your attention.`;
    case "auditor":
      return `${persona.name}, you have read-only access to all ${total} records and the full audit trail.`;
  }
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
