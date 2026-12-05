import { StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MockAppBar, MockData, MockRegion, MockTabs } from "./mock-parts";

// Rohit's "Needs my action" tab from the seed data, longest waiting first.
const rows = [
  {
    id: "VT-0137",
    version: 1,
    title: "Moisture content, batch BN-2286",
    owner: "Ananya",
    result: "0.42% w/w",
  },
  {
    id: "VT-0140",
    version: 1,
    title: "Dissolution test, batch BN-2289",
    owner: "Kabir",
    result: "88%",
  },
  {
    id: "VT-0141",
    version: 2,
    title: "Assay by HPLC, batch BN-2290",
    owner: "Kabir",
    result: "101.3%",
  },
  {
    id: "VT-0142",
    version: 3,
    title: "Dissolution test, batch BN-2291",
    owner: "Ananya",
    result: "86%",
  },
] as const;

export const queueMockDescription =
  "The reviewer’s queue: four records waiting for Rohit’s review, each with its owner, result, an Awaiting review status and the next step, such as Review v3.";

export function QueueMock() {
  return (
    <>
      <MockAppBar active="queue" personId="rohit" />
      <div className="flex flex-col gap-6 px-16 py-8">
        <MockRegion step={1}>
          <p className="type-h2">My queue</p>
          <p className="mt-2 type-body text-muted">
            <MockData>Rohit, 4 records are waiting for your review.</MockData>
          </p>
        </MockRegion>
        <MockRegion step={2}>
          <MockTabs
            items={[
              { label: "Needs my action", count: 4, active: true },
              { label: "All records", count: 12 },
            ]}
          />
        </MockRegion>
        <MockRegion step={3}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Record</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Next step</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="whitespace-nowrap">
                    <MockData className="type-mono font-medium text-accent underline underline-offset-4">
                      {row.id}
                    </MockData>{" "}
                    <MockData className="type-mono text-muted">
                      v{row.version}
                    </MockData>
                  </TableCell>
                  <TableCell>
                    <MockData>{row.title}</MockData>
                  </TableCell>
                  <TableCell>
                    <MockData>{row.owner}</MockData>
                  </TableCell>
                  <TableCell>
                    <MockData className="type-mono">{row.result}</MockData>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status="awaiting-review" />
                  </TableCell>
                  <TableCell>
                    <MockData>Review v{row.version}</MockData>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </MockRegion>
      </div>
    </>
  );
}
