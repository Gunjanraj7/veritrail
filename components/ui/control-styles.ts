/**
 * Shared look for text-like form controls (Input, Textarea, Select). Invalid
 * state changes the border, and Field adds an icon and message, so errors
 * never rely on colour alone.
 */
export const controlStyles =
  "w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-ink transition-colors aria-invalid:border-danger disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-muted";

/** Only for Input and Textarea: a <select> always matches :read-only. */
export const textControlStyles =
  "placeholder:text-muted read-only:bg-surface-muted";
