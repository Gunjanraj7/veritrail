import {
  ArrowLeft,
  ChevronRight,
  Columns2,
  Rows3,
  Signature,
  Undo2,
} from "lucide-react";
import type { ReactNode } from "react";

import { addedStyles, removedStyles } from "@/components/prototype/text-diff";
import { StatusBadge } from "@/components/ui/status-badge";
import { Table } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import {
  MockAppBar,
  MockButton,
  MockData,
  MockRegion,
  MockSegmented,
  MockTabs,
} from "./mock-parts";

// VT-0142's observations, v2 and v3, from the seed data.
const OBSERVATIONS_BEFORE =
  "Six vessels, paddle 50 rpm, 900 mL buffer pH 6.8. Replicates: 85, 88, 84, 87, 86, 86 (% dissolved at 30 min). Mean 86%.";
// v3 = start + added + end: the one phrase the word diff highlights.
const OBSERVATIONS_START = "Six vessels, paddle 50 rpm, 900 mL buffer pH 6.8";
const OBSERVATIONS_ADDED = ", bath at 37.0 °C";
const OBSERVATIONS_END =
  ". Replicates: 85, 88, 84, 87, 86, 86 (% dissolved at 30 min). Mean 86%.";

export const reviewMockDescription =
  "The reviewer’s view of record VT-0142, version 3, awaiting review. It shows that 2 of 6 fields changed since version 2, the reviewer’s request next to the scientist’s reason for the change, and a side-by-side comparison: the instrument changed from DIS-02 to DIS-03, and the observations gained “bath at 37.0 °C”. Buttons to request changes or to approve and sign sit at the top right.";

export function ReviewMock() {
  return (
    <>
      <MockAppBar active="queue" personId="rohit" />
      <div className="flex flex-col px-16 py-7">
        <MockRegion step={1}>
          <span className="inline-flex items-center gap-1.5 type-body-sm font-medium underline underline-offset-4">
            <ArrowLeft className="size-4" />
            My queue
          </span>
          <div className="mt-5 flex items-start justify-between gap-6">
            <div>
              <p className="type-eyebrow text-muted">
                <MockData>VT-0142 · v3</MockData>
              </p>
              <p className="mt-2 type-h2">
                <MockData>Dissolution test, batch BN-2291</MockData>
              </p>
              <div className="mt-3 flex items-center gap-5 type-body-sm text-muted">
                <StatusBadge status="awaiting-review" />
                <span>
                  Owner:{" "}
                  <MockData className="text-ink">Ananya Kulkarni</MockData>
                </span>
                <span>
                  Last change:{" "}
                  <MockData className="type-mono">
                    4 Dec 2026, 14:02 IST
                  </MockData>
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <MockButton variant="secondary" icon={Undo2}>
                Request changes…
              </MockButton>
              <MockButton icon={Signature}>Approve and sign…</MockButton>
            </div>
          </div>
        </MockRegion>

        <MockRegion step={2} className="mt-7">
          <MockTabs
            items={[
              { label: "Changes since v2", active: true },
              { label: "Details" },
              { label: "History" },
            ]}
          />
        </MockRegion>

        <MockRegion step={3} className="mt-6 flex items-end justify-between">
          <div>
            <p className="type-h3">Changes since v2</p>
            <p className="mt-1 type-body-sm text-muted">
              <MockData>
                2 of 6 fields changed: Instrument and Observations.
              </MockData>
            </p>
          </div>
          <span className="flex items-center gap-3">
            <span className="type-label text-muted">Layout</span>
            <MockSegmented
              items={[
                { label: "Side by side", icon: Columns2, active: true },
                { label: "Inline", icon: Rows3 },
              ]}
            />
          </span>
        </MockRegion>

        <MockRegion step={4} className="mt-5 grid grid-cols-2 gap-4">
          <Quote caption="Rohit asked, on v2">
            The printout shows this run on DIS-03, not DIS-02. Correct the
            instrument and add the bath temperature.
          </Quote>
          <Quote caption="Ananya’s reason for v3">
            Corrected the instrument to DIS-03 and added the bath temperature.
          </Quote>
        </MockRegion>

        <MockRegion step={5} className="mt-5">
          <Table>
            <thead className="border-b border-line bg-surface-muted">
              <tr>
                <Head className="w-40">Field</Head>
                <Head>v2 (before)</Head>
                <Head>v3 (after)</Head>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr className="align-top">
                <th scope="row" className="px-4 py-3 type-label">
                  Instrument
                </th>
                <td className="px-4 py-3 leading-6">
                  <del className={removedStyles}>
                    <MockData>DIS-02</MockData>
                  </del>
                </td>
                <td className="px-4 py-3 leading-6">
                  <ins className={addedStyles}>
                    <MockData>DIS-03</MockData>
                  </ins>
                </td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="px-4 py-3 type-label">
                  Observations
                </th>
                <td className="px-4 py-3 leading-6">
                  <MockData>{OBSERVATIONS_BEFORE}</MockData>
                </td>
                <td className="px-4 py-3 leading-6">
                  <MockData>{OBSERVATIONS_START}</MockData>
                  <ins className={addedStyles}>
                    <MockData>{OBSERVATIONS_ADDED}</MockData>
                  </ins>
                  <MockData>{OBSERVATIONS_END}</MockData>
                </td>
              </tr>
            </tbody>
          </Table>
          <p className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 type-label">
            <ChevronRight className="size-4 text-muted" />4 unchanged fields
          </p>
        </MockRegion>
      </div>
    </>
  );
}

function Head({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <th
      scope="col"
      className={cn("px-4 py-3 type-caption font-medium text-muted", className)}
    >
      {children}
    </th>
  );
}

function Quote({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="rounded-lg border border-line bg-surface p-4">
      <figcaption className="type-caption text-muted">{caption}</figcaption>
      <blockquote className="mt-1 type-body-sm">
        <MockData>“{children}”</MockData>
      </blockquote>
    </figure>
  );
}
