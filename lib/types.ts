/**
 * Where a record is in its review lifecycle:
 * draft → awaiting-review → (changes-requested → awaiting-review)* → approved.
 * Kebab-case so the same values work in URLs and filters.
 */
export type RecordStatus =
  "draft" | "awaiting-review" | "changes-requested" | "approved";
