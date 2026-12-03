import { cn } from "@/lib/utils";

const textStyles = [
  {
    name: "Display",
    className: "type-display",
    spec: "56/64 · Semibold · −2.5%",
    use: "Case study hero",
    sample: "What changed, and why",
  },
  {
    name: "Heading 1",
    className: "type-h1",
    spec: "40/48 · Semibold · −2%",
    use: "Page titles",
    sample: "Record review, made legible",
  },
  {
    name: "Heading 2",
    className: "type-h2",
    spec: "32/40 · Semibold · −1.5%",
    use: "Case study sections",
    sample: "Reviewers hunt for what changed",
  },
  {
    name: "Heading 3",
    className: "type-h3",
    spec: "24/32 · Semibold · −1%",
    use: "Sub-sections",
    sample: "Signature meaning, in plain words",
  },
  {
    name: "Heading 4",
    className: "type-h4",
    spec: "18/28 · Semibold",
    use: "Card, panel and dialog titles",
    sample: "Changes since version 2",
  },
  {
    name: "Body large",
    className: "type-body-lg",
    spec: "18/28 · Regular",
    use: "Case study lead paragraphs",
    sample:
      "Every record has to be attributable, legible, contemporaneous, original and accurate.",
  },
  {
    name: "Body",
    className: "type-body",
    spec: "16/24 · Regular",
    use: "Default reading text",
    sample:
      "Rohit opens the record and sees exactly which fields changed since the version he last reviewed.",
  },
  {
    name: "Body small",
    className: "type-body-sm",
    spec: "14/20 · Regular",
    use: "Dense app UI, tables",
    sample: "Ananya resubmitted VT-0142 after correcting replicate 2.",
  },
  {
    name: "Label",
    className: "type-label",
    spec: "14/20 · Medium",
    use: "Form labels, tabs",
    sample: "Reason for change",
  },
  {
    name: "Caption",
    className: "type-caption",
    spec: "12/16 · Regular",
    use: "Hints, metadata",
    sample: "Updated 14 Mar 2026, 14:02 IST by Ananya",
  },
  {
    name: "Mono",
    className: "type-mono",
    spec: "Plex Mono · 14/20 · tabular",
    use: "Record IDs, timestamps, hashes",
    sample: "VT-0142 · v3 · 2026-03-14 14:02 IST · sha256:9f2c…e81a",
  },
  {
    name: "Eyebrow",
    className: "type-eyebrow",
    spec: "Plex Mono · 12/16 · Medium · caps +8%",
    use: "Section labels",
    sample: "Design decisions",
  },
];

export function TypeSpecimens() {
  return (
    <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
      {textStyles.map((style) => (
        <li
          key={style.className}
          className="grid gap-3 p-6 md:grid-cols-[13rem_minmax(0,1fr)] md:items-baseline md:gap-8"
        >
          <div className="flex flex-col gap-1">
            <p className="type-label text-ink">{style.name}</p>
            <code className="font-mono type-caption text-accent">
              {style.className}
            </code>
            <p className="type-caption text-muted">{style.spec}</p>
            <p className="type-caption text-muted">{style.use}</p>
          </div>
          <p className={cn(style.className, "break-words text-ink")}>
            {style.sample}
          </p>
        </li>
      ))}
    </ul>
  );
}
