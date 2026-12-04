// The fictional lab is in India, so every time is shown in IST, labelled, so
// nobody has to guess the time zone in an audit trail.
const TIME_ZONE = "Asia/Kolkata";

// India has no daylight saving, so a fixed offset converts IST wall-clock
// times exactly. Elsewhere this shortcut would be wrong twice a year.
const IST_OFFSET_MS = (5 * 60 + 30) * 60_000;

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

type Parts = Record<"day" | "month" | "year" | "hour" | "minute", string>;

function istParts(iso: string): Parts {
  // Assembled from parts rather than taken whole: browsers differ on the
  // separator between date and time ("," or "at").
  const parts: Parts = { day: "", month: "", year: "", hour: "", minute: "" };
  for (const { type, value } of formatter.formatToParts(new Date(iso))) {
    if (type in parts) parts[type as keyof Parts] = value;
  }
  return parts;
}

/** "14 Mar 2026, 14:02 IST" */
export function formatDateTime(iso: string): string {
  const p = istParts(iso);
  return `${p.day} ${p.month} ${p.year}, ${p.hour}:${p.minute} IST`;
}

/** "14 Mar 2026" */
export function formatDate(iso: string): string {
  const p = istParts(iso);
  return `${p.day} ${p.month} ${p.year}`;
}

/** "14:02 IST" */
export function formatTime(iso: string): string {
  const p = istParts(iso);
  return `${p.hour}:${p.minute} IST`;
}

/**
 * The instant that was `time` (24-hour "HH:MM", IST) on the day `daysAgo`
 * days before `now`, as an ISO string. Seed data uses it so the demo history
 * always ends in the last few days, however long ago the site was built.
 */
export function istDaysAgo(now: Date, daysAgo: number, time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  // Shift into IST so the UTC getters read the IST calendar date.
  const istNow = new Date(now.getTime() + IST_OFFSET_MS);
  const istWallClockAsUtc = Date.UTC(
    istNow.getUTCFullYear(),
    istNow.getUTCMonth(),
    istNow.getUTCDate() - daysAgo, // Date.UTC rolls back across months and years
    hours,
    minutes,
  );
  return new Date(istWallClockAsUtc - IST_OFFSET_MS).toISOString();
}
