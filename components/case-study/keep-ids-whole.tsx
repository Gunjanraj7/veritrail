const recordId = /(VT-\d{4})/;

/**
 * Prose with record IDs that never break at their hyphen: a line ending in
 * "VT-" and starting with "0143" reads as two things.
 */
export function KeepIdsWhole({ text }: { text: string }) {
  // split() with a capture group keeps the IDs, at every odd index.
  return text.split(recordId).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
