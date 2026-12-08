import { ArrowLeft, Copy, Download, Info, Plus, Trash2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ColourTokens } from "@/components/styleguide/colour-tokens";
import {
  ElevationScale,
  RadiusScale,
  SpacingScale,
} from "@/components/styleguide/foundations";
import { SegmentedControlDemo } from "@/components/styleguide/segmented-control-demo";
import { Example, StyleguideSection } from "@/components/styleguide/section";
import { TypeSpecimens } from "@/components/styleguide/type-specimens";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { recordStatusMeta, StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TextLink } from "@/components/ui/text-link";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip } from "@/components/ui/tooltip";
import type { RecordStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Style guide",
  // An internal reference page: keep it out of search results.
  robots: { index: false, follow: false },
};

const sections = [
  { id: "colour", label: "Colour" },
  { id: "typography", label: "Typography" },
  { id: "foundations", label: "Spacing & elevation" },
  { id: "buttons", label: "Buttons" },
  { id: "badges", label: "Badges & status" },
  { id: "alerts", label: "Alerts" },
  { id: "forms", label: "Form fields" },
  { id: "cards", label: "Cards" },
  { id: "tables", label: "Tables" },
  { id: "tabs", label: "Tabs & segmented" },
  { id: "overlays", label: "Tooltips & dialogs" },
];

const statuses = Object.keys(recordStatusMeta) as RecordStatus[];

// Fictional sample data: every record and person here is invented.
const sampleRecords: {
  id: string;
  title: string;
  status: RecordStatus;
  owner: string;
  updated: string;
}[] = [
  {
    id: "VT-0142",
    title: "Dissolution test, batch BN-2291",
    status: "awaiting-review",
    owner: "Ananya",
    updated: "14 Mar 2026 14:02",
  },
  {
    id: "VT-0139",
    title: "pH of buffer solution",
    status: "changes-requested",
    owner: "Ananya",
    updated: "13 Mar 2026 09:41",
  },
  {
    id: "VT-0131",
    title: "Moisture content, batch BN-2284",
    status: "approved",
    owner: "Kabir",
    updated: "11 Mar 2026 16:20",
  },
  {
    id: "VT-0128",
    title: "Assay by HPLC, batch BN-2280",
    status: "draft",
    owner: "Ananya",
    updated: "10 Mar 2026 11:05",
  },
];

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Style guide sections" className="mb-12 lg:mb-0">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:sticky lg:top-8 lg:flex-col lg:gap-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="type-body-sm text-muted transition-colors hover:text-ink"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main" className="flex min-w-0 flex-col gap-16">
        <header>
          <TextLink
            href="/"
            className="inline-flex items-center gap-1.5 type-body-sm"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Case study
          </TextLink>
          <p className="mt-8 type-eyebrow text-muted">
            Internal · not linked from the site
          </p>
          <h1 className="mt-3 type-h1">Design system</h1>
          <p className="mt-4 max-w-2xl type-body-lg text-muted">
            The tokens and components the case study and prototype are built
            from. Colour values and contrast ratios are read live from the CSS,
            so they always match what ships.
          </p>
        </header>

        <StyleguideSection
          id="colour"
          title="Colour"
          description="Two tiers: primitives hold the raw values, and components only use semantic tokens. Tailwind’s default palette is removed, so off-system colours can’t be used. Text needs 4.5:1 contrast; control borders and focus rings need 3:1."
        >
          <ColourTokens />
        </StyleguideSection>

        <StyleguideSection
          id="typography"
          title="Typography"
          description="Inter for the interface, IBM Plex Mono for IDs, timestamps and hashes. Pages and components use the named text styles; the raw size scale is for one-offs."
        >
          <TypeSpecimens />
        </StyleguideSection>

        <StyleguideSection
          id="foundations"
          title="Spacing, radii and elevation"
          description="A 4px unit on an 8-pt grid. Corners stay small and consistent. Borders do most of the separating; shadows are for things that float."
        >
          <Example title="Spacing">
            <SpacingScale />
          </Example>
          <Example title="Radii">
            <RadiusScale />
          </Example>
          <Example title="Elevation" tone="canvas">
            <ElevationScale />
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="buttons"
          title="Buttons"
          description="One primary action per view. Destructive actions are red and ask for confirmation. Buttons that open a dialog end with an ellipsis."
        >
          <Example title="Variants">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Approve</Button>
              <Button variant="secondary">Request changes…</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="danger">
                <Trash2 aria-hidden="true" />
                Discard draft…
              </Button>
            </div>
          </Example>
          <Example title="Sizes · 32 / 40 / 48px">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button>Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Example>
          <Example
            title="Icons and states"
            note="Loading keeps the button focusable (aria-disabled, not disabled), so screen-reader users don’t lose their place mid-action."
          >
            <div className="flex flex-wrap items-center gap-3">
              <Button>
                <Plus aria-hidden="true" />
                New record
              </Button>
              <Button variant="secondary">
                <Download aria-hidden="true" />
                Export CSV
              </Button>
              <Button disabled>Disabled</Button>
              <Button loading>Signing…</Button>
            </div>
          </Example>
          <Example
            title="Icon-only, with tooltips"
            note="Icon buttons require a label prop (TypeScript enforces it): it becomes the accessible name. The tooltip shows the same words to sighted users."
          >
            <div className="flex flex-wrap items-center gap-3">
              <Tooltip content="Copy record ID">
                <IconButton label="Copy record ID">
                  <Copy aria-hidden="true" />
                </IconButton>
              </Tooltip>
              <Tooltip content="What does signing mean?">
                <IconButton label="What does signing mean?" variant="secondary">
                  <Info aria-hidden="true" />
                </IconButton>
              </Tooltip>
            </div>
          </Example>
          <Example
            title="Link styled as a button"
            note="Navigation stays a link (it changes the URL); buttonStyles() gives it the same look."
          >
            <Link
              href="/app"
              className={buttonStyles({ variant: "secondary" })}
            >
              Open the prototype
            </Link>
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="badges"
          title="Badges and status"
          description="Status always pairs colour with its own icon shape and a text label, so it still reads in greyscale and for colour-blind users."
        >
          <Example title="Record status">
            <div className="flex flex-wrap items-center gap-3">
              {statuses.map((status) => (
                <StatusBadge key={status} status={status} />
              ))}
            </div>
          </Example>
          <Example title="Tones">
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Neutral</Badge>
              <Badge tone="accent" icon={Info}>
                Accent
              </Badge>
              <Badge tone="success">Success</Badge>
              <Badge tone="warning">Warning</Badge>
              <Badge tone="danger">Danger</Badge>
            </div>
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="alerts"
          title="Alerts"
          description="Banners for messages about the page or a task. Each tone has its own icon and the text stays dark on a pale tint, so the meaning doesn’t rest on colour."
        >
          <Example
            title="Tones"
            note="A banner that appears after an action gets role=“status” (or “alert” if urgent); one that’s there on page load stays silent."
          >
            <div className="flex flex-col gap-3">
              <Alert title="Waiting for QA review">
                Submitted 3 Dec 2026, 14:02 IST. You can’t edit it while it’s in
                review.
              </Alert>
              <Alert tone="success" title="VT-0143 submitted for review">
                It’s now waiting for QA review.
              </Alert>
              <Alert tone="warning" title="Out of specification">
                94.1% is outside 95.0% to 105.0% of label claim.
              </Alert>
              <Alert tone="danger" title="Rohit requested changes to v2">
                “Replicate 2 doesn’t match the raw data printout.”
              </Alert>
            </div>
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="forms"
          title="Form fields"
          description="Every control has a visible label. Hints and errors are linked to the control, so screen readers announce them on focus. An error adds an icon and a message, not just a red border."
        >
          <Example
            title="Field states"
            note="A required field shows an asterisk; the control’s required attribute is what assistive tech announces."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Sample ID" hint="As printed on the vial label">
                <Input placeholder="VT-0000" />
              </Field>
              <Field label="Batch number" required>
                <Input defaultValue="BN-2291" />
              </Field>
              <Field
                label="pH reading"
                error="Enter a value between 0 and 14"
                required
              >
                <Input defaultValue="15.2" inputMode="decimal" />
              </Field>
              <Field label="Test method" required>
                <Select defaultValue="">
                  <option value="" disabled>
                    Choose a method…
                  </option>
                  <option value="dissolution">Dissolution</option>
                  <option value="assay">Assay (HPLC)</option>
                  <option value="moisture">Moisture (Karl Fischer)</option>
                </Select>
              </Field>
              <Field label="Instrument" hint="Locked once the run starts">
                <Input defaultValue="HPLC-02" disabled />
              </Field>
              <Field label="Submitted by">
                <Input defaultValue="Ananya · Lab Scientist" readOnly />
              </Field>
              <Field
                label="Reason for change"
                hint="Shown in the audit trail next to your name"
                required
                className="md:col-span-2"
              >
                <Textarea placeholder="e.g. Corrected a transcription error in replicate 2" />
              </Field>
            </div>
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="cards"
          title="Cards"
          description="A bordered surface for grouping related content. CardTitle takes the heading level that fits the page outline; the look stays the same."
        >
          <Example title="Record summary" tone="canvas">
            <Card className="max-w-md">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <span className="type-mono text-muted">VT-0142 · v3</span>
                  <StatusBadge status="awaiting-review" />
                </div>
                <CardTitle>Dissolution test, batch BN-2291</CardTitle>
                <CardDescription>
                  Submitted by Ananya for QA review.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 type-body-sm">
                  <dt className="text-muted">Result</dt>
                  <dd>
                    <span className="type-mono">86%</span> released at 30 min
                  </dd>
                  <dt className="text-muted">Changed fields</dt>
                  <dd>2 since v2</dd>
                  <dt className="text-muted">Updated</dt>
                  <dd className="type-mono">14 Mar 2026 14:02</dd>
                </dl>
              </CardContent>
              <CardFooter>
                <Button size="sm">Review changes</Button>
                <Button size="sm" variant="ghost">
                  View history
                </Button>
              </CardFooter>
            </Card>
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="tables"
          title="Tables"
          description="Real table markup with column headers, so screen readers can announce them. Monospaced IDs and tabular numbers keep columns aligned; the table scrolls sideways instead of squashing on narrow screens."
        >
          <Table label="Sample records">
            <TableCaption srOnly>Sample records in a review queue</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Record</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <span className="type-mono">{record.id}</span>
                  </TableCell>
                  <TableCell>{record.title}</TableCell>
                  <TableCell>
                    <StatusBadge status={record.status} />
                  </TableCell>
                  <TableCell>{record.owner}</TableCell>
                  <TableCell className="text-right">
                    <span className="type-mono whitespace-nowrap text-muted">
                      {record.updated}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </StyleguideSection>

        <StyleguideSection
          id="tabs"
          title="Tabs and segmented controls"
          description="Arrow keys move between options. Underline tabs switch sections; segmented tabs switch views of the same content. A segmented control looks the same but sets a value, so it’s a radio group."
        >
          <Example title="Underline">
            <Tabs defaultValue="details">
              <TabsList aria-label="Record sections">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="changes">Changes</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="type-body-sm text-muted">
                Record fields, as submitted.
              </TabsContent>
              <TabsContent value="changes" className="type-body-sm text-muted">
                What changed since the last reviewed version.
              </TabsContent>
              <TabsContent value="history" className="type-body-sm text-muted">
                Every version, signature and comment.
              </TabsContent>
            </Tabs>
          </Example>
          <Example title="Segmented">
            <Tabs defaultValue="timeline" variant="segmented">
              <TabsList aria-label="Audit trail view">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="table">Table</TabsTrigger>
              </TabsList>
              <TabsContent value="timeline" className="type-body-sm text-muted">
                Events as a readable story, newest first.
              </TabsContent>
              <TabsContent value="table" className="type-body-sm text-muted">
                The same events as rows, for power users.
              </TabsContent>
            </Tabs>
          </Example>
          <Example
            title="Segmented control"
            note="The selected option is outlined as well as raised: a white pill alone is 1.11:1 against the track, the outline is 3.28:1."
          >
            <SegmentedControlDemo />
          </Example>
        </StyleguideSection>

        <StyleguideSection
          id="overlays"
          title="Tooltips and dialogs"
          description="Tooltips are only for supplementary text. Dialogs move focus inside, trap it there, close with Esc, and return focus to the button that opened them."
        >
          <Example title="Tooltip">
            <Tooltip content="Shown on hover and on keyboard focus">
              <Button variant="secondary">Hover or focus me</Button>
            </Tooltip>
          </Example>
          <Example
            title="Dialogs"
            note="A confirmation focuses the safe choice first. A form dialog focuses its first field."
          >
            <div className="flex flex-wrap items-center gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="danger">
                    <Trash2 aria-hidden="true" />
                    Discard draft…
                  </Button>
                </DialogTrigger>
                <DialogContent size="sm">
                  <DialogHeader>
                    <DialogTitle>Discard this draft?</DialogTitle>
                    <DialogDescription>
                      VT-0128 and its unsaved values will be deleted. This can’t
                      be undone.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter className="mt-6">
                    <DialogClose asChild>
                      <Button variant="secondary">Keep draft</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button variant="danger">Discard</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary">Request changes…</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request changes</DialogTitle>
                    <DialogDescription>
                      VT-0142 goes back to Ananya with your comment, which is
                      also recorded in the audit trail.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogBody>
                    <Field
                      label="Comment"
                      hint="Say what needs to change and why"
                      required
                    >
                      <Textarea placeholder="e.g. Replicate 2 doesn’t match the raw data printout" />
                    </Field>
                  </DialogBody>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="ghost">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button>Send back to Ananya</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </Example>
        </StyleguideSection>
      </main>
    </div>
  );
}
