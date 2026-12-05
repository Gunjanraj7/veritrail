/**
 * Rows to CSV (RFC 4180). Every cell is quoted, so commas, quotes and line
 * breaks in free text can't shift columns. Cells a spreadsheet would run as
 * a formula (starting with = + - @, tab or carriage return) get a leading
 * apostrophe: a "reason" typed as =HYPERLINK(...) stays plain text when an
 * auditor opens the file (CSV injection).
 */
export function toCsv(rows: readonly (readonly string[])[]): string {
  return rows.map((row) => row.map(toCell).join(",")).join("\r\n");
}

function toCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

/**
 * Downloads text as a .csv file, entirely in the browser. The byte-order mark
 * tells Excel the file is UTF-8, so "°C" and "→" don't turn into gibberish.
 */
export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob(["﻿", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  // Revoked a moment later: some browsers read the file asynchronously.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
