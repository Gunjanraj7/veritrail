"use client";

import { Download, FilterX } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  auditActionNames,
  auditActions,
  auditTrailCsv,
  filterEvents,
  filtersToQuery,
  hasActiveFilters,
  noFilters,
  parseFilters,
  type AuditFilters,
} from "@/lib/audit";
import { downloadCsv } from "@/lib/csv";
import { people } from "@/lib/people";
import { istDateKey } from "@/lib/time";
import { useDemoData } from "@/lib/use-demo";

import { DemoLoading, PrototypeMain } from "../prototype-main";
import { AuditTable } from "./audit-table";
import { AuditTimeline } from "./audit-timeline";

type View = "timeline" | "table";

export function AuditScreen() {
  const data = useDemoData();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [view, setView] = useState<View>("timeline");
  const [exportMessage, setExportMessage] = useState("");

  if (!data) return <DemoLoading />;

  const filters = parseFilters(searchParams);
  const filtered = hasActiveFilters(filters);
  const matching = filterEvents(data.events, filters);
  // Stored oldest first, like the log; people read newest first.
  const newestFirst = [...matching].reverse();

  function applyFilters(next: AuditFilters) {
    const query = filtersToQuery(next);
    // replace, not push: tweaking a filter shouldn't fill the Back button's history.
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
    setExportMessage("");
  }

  function setFilter(key: keyof AuditFilters, value: string) {
    // parseFilters re-validates on the way back in, so a raw string is safe here.
    const query = new URLSearchParams(filtersToQuery(filters));
    if (value) query.set(key, value);
    else query.delete(key);
    applyFilters(parseFilters(query));
  }

  function handleExport() {
    const today = istDateKey(new Date().toISOString());
    const filename = `veritrail-audit-trail-${today}${filtered ? "-filtered" : ""}.csv`;
    downloadCsv(filename, auditTrailCsv(matching));
    setExportMessage(
      `Exported ${matching.length} ${matching.length === 1 ? "event" : "events"} to ${filename}.`,
    );
  }

  return (
    <PrototypeMain>
      <h1 className="type-h2">Audit trail</h1>
      <p className="mt-2 max-w-2xl type-body text-muted">
        Every time a record was created, submitted, sent back or approved: who
        did it, when, and why. Draft saves aren’t recorded, because nobody has
        relied on a draft yet.
      </p>

      <form
        role="search"
        aria-label="Filter the audit trail"
        onSubmit={(event) => event.preventDefault()}
        className="mt-8 grid gap-4 rounded-lg border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:items-end"
      >
        <Field label="Record">
          <Select
            value={filters.record}
            onChange={(e) => setFilter("record", e.target.value)}
          >
            <option value="">All records</option>
            {data.records.map((record) => (
              <option key={record.id} value={record.id}>
                {record.id}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Person">
          <Select
            value={filters.person}
            onChange={(e) => setFilter("person", e.target.value)}
          >
            <option value="">Everyone</option>
            {Object.values(people).map((person) => (
              <option key={person.id} value={person.id}>
                {person.fullName}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Action">
          <Select
            value={filters.action}
            onChange={(e) => setFilter("action", e.target.value)}
          >
            <option value="">All actions</option>
            {auditActions.map((action) => (
              <option key={action} value={action}>
                {auditActionNames[action]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="From (IST)">
          <Input
            type="date"
            value={filters.from}
            max={filters.to || undefined}
            onChange={(e) => setFilter("from", e.target.value)}
          />
        </Field>
        <Field label="To (IST)">
          <Input
            type="date"
            value={filters.to}
            min={filters.from || undefined}
            onChange={(e) => setFilter("to", e.target.value)}
          />
        </Field>
        <Button
          variant="ghost"
          onClick={() => applyFilters(noFilters)}
          disabled={!filtered}
        >
          <FilterX aria-hidden="true" />
          Clear filters
        </Button>
      </form>

      <Tabs
        variant="segmented"
        value={view}
        onValueChange={(next) =>
          setView(next === "table" ? "table" : "timeline")
        }
        className="mt-8"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <TabsList aria-label="Audit trail view">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="table">Table</TabsTrigger>
          </TabsList>
          {/* Announced when filters change the count. */}
          <p role="status" className="type-body-sm text-muted">
            {filtered
              ? `Showing ${matching.length} of ${data.events.length} events`
              : `${data.events.length} events`}
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            disabled={matching.length === 0}
            className="sm:ml-auto"
          >
            <Download aria-hidden="true" />
            {filtered ? "Export filtered CSV" : "Export CSV"}
          </Button>
        </div>
        <p role="status" className="type-body-sm text-success empty:hidden">
          {exportMessage}
        </p>

        {matching.length === 0 ? (
          <Alert
            title="No events match these filters"
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => applyFilters(noFilters)}
              >
                Clear filters
              </Button>
            }
          >
            Try a wider date range, or another record or person.
          </Alert>
        ) : (
          <>
            <TabsContent value="timeline">
              <AuditTimeline events={newestFirst} />
            </TabsContent>
            <TabsContent value="table">
              <AuditTable events={newestFirst} />
            </TabsContent>
          </>
        )}
      </Tabs>
    </PrototypeMain>
  );
}
