import { diffWords, type ChangeObject } from "diff";

import { cn } from "@/lib/utils";

/*
 * Removed text is struck through and added text underlined, on red and green
 * tints: three cues, so a change reads in greyscale too. Screen readers don't
 * announce <del>/<ins> by default, so each change starts with hidden words.
 */
export const removedStyles =
  "rounded-sm bg-danger-subtle px-0.5 text-danger line-through decoration-1";
export const addedStyles =
  "rounded-sm bg-success-subtle px-0.5 text-success underline decoration-1 underline-offset-2";

/*
 * jsdiff's default tokenizer splits "37.0" at the point, and can then match
 * that "." to an unrelated full stop, so one added phrase shows as two
 * highlights. Unicode word segmentation keeps decimal numbers whole.
 */
const wordSegmenter = new Intl.Segmenter("en", { granularity: "word" });

// In the live diff the tints fade in, to lead the eye to what changed. The
// case-study pictures share the styles above but stay still.
const arrive = "motion-safe:animate-highlight-in";

function Removed({ children }: { children: string }) {
  return (
    <del className={cn(removedStyles, arrive)}>
      <span className="sr-only">Removed: </span>
      {children}
    </del>
  );
}

function Added({ children }: { children: string }) {
  return (
    <ins className={cn(addedStyles, arrive)}>
      <span className="sr-only">Added: </span>
      {children}
    </ins>
  );
}

type TextDiffProps = {
  before: string;
  after: string;
  /**
   * `inline` interleaves removals and additions in one text. `before` and
   * `after` show one side each, for side-by-side columns.
   */
  show: "inline" | "before" | "after";
  /**
   * `words` highlights the changed words inside free text. `whole` treats the
   * value as one unit: "DIS-02" → "DIS-03" is a replaced instrument, not a
   * changed digit.
   */
  granularity: "words" | "whole";
};

export function TextDiff({ before, after, show, granularity }: TextDiffProps) {
  const parts: ChangeObject<string>[] =
    granularity === "words"
      ? diffWords(before, after, { intlSegmenter: wordSegmenter })
      : [
          { value: before, removed: true, added: false, count: 1 },
          { value: after, removed: false, added: true, count: 1 },
        ];

  return (
    <span className="whitespace-pre-wrap">
      {parts.map((part, i) => {
        if (part.removed)
          return show === "after" ? null : (
            <Removed key={i}>{part.value}</Removed>
          );
        if (part.added)
          return show === "before" ? null : <Added key={i}>{part.value}</Added>;
        return <span key={i}>{part.value}</span>;
      })}
    </span>
  );
}
