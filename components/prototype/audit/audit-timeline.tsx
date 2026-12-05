import { TextLink } from "@/components/ui/text-link";
import { reasonLabels } from "@/lib/audit";
import { people } from "@/lib/people";
import { auditActionLabels, fieldLabels } from "@/lib/records";
import { formatDate, formatTime, istDateKey } from "@/lib/time";
import type { AuditEvent } from "@/lib/types";

import { TextDiff } from "../text-diff";
import { ActionDot } from "./action-meta";

type AuditTimelineProps = {
  /** Newest first. */
  events: readonly AuditEvent[];
  /** Off inside a record's own page, where the record is already known. */
  showRecord?: boolean;
  /** Day headings sit under the page's own heading level. */
  dayHeading?: "h2" | "h3";
};

/**
 * The audit trail as a story: grouped by day, one plain sentence per event,
 * with the reason and the exact field changes underneath. Readable without
 * knowing the system, which is the point for auditors (and the novice view
 * next to the power user's table).
 */
export function AuditTimeline({
  events,
  showRecord = true,
  dayHeading: DayHeading = "h2",
}: AuditTimelineProps) {
  const days = groupByDay(events);

  return (
    <div className="flex flex-col gap-8">
      {days.map(({ key, events: dayEvents }) => (
        <section key={key} aria-labelledby={`day-${key}`}>
          <DayHeading id={`day-${key}`} className="type-eyebrow text-muted">
            {formatDate(dayEvents[0].at)}
          </DayHeading>
          <ol className="mt-4">
            {dayEvents.map((event, i) => (
              <TimelineEvent
                key={event.id}
                event={event}
                showRecord={showRecord}
                isLast={i === dayEvents.length - 1}
              />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function TimelineEvent({
  event,
  showRecord,
  isLast,
}: {
  event: AuditEvent;
  showRecord: boolean;
  isLast: boolean;
}) {
  const person = people[event.actorId];
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {/* The connecting line, drawn behind the dots. */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-line"
        />
      )}
      <ActionDot action={event.action} className="relative" />
      <div className="min-w-0 flex-1 pt-1">
        <p className="type-body-sm">
          <span className="font-medium">{person.fullName}</span>{" "}
          {auditActionLabels[event.action]}{" "}
          {showRecord ? (
            <TextLink
              href={`/app/record/${event.recordId}`}
              className="type-mono"
            >
              {event.recordId}
            </TextLink>
          ) : (
            "this record"
          )}{" "}
          <span className="type-mono">v{event.version}</span>
        </p>
        <p className="mt-0.5 type-caption text-muted">
          <span className="font-mono">{formatTime(event.at)}</span> ·{" "}
          {person.title} · <span className="font-mono">{event.id}</span>
        </p>

        {event.reason && (
          <p className="mt-2 max-w-prose type-body-sm">
            <span className="text-muted">{reasonLabels[event.action]}: </span>
            {event.reason}
          </p>
        )}

        {event.changes.length > 0 && (
          <dl className="mt-2 flex max-w-prose flex-col gap-1 type-body-sm">
            {event.changes.map((change) => (
              <div key={change.field}>
                <dt className="inline text-muted">
                  {fieldLabels[change.field]}:{" "}
                </dt>
                <dd className="inline">
                  <TextDiff
                    before={change.from}
                    after={change.to}
                    show="inline"
                    granularity={
                      change.field === "observations" ? "words" : "whole"
                    }
                  />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </li>
  );
}

/** Consecutive events on the same IST calendar day. Expects time order. */
function groupByDay(events: readonly AuditEvent[]) {
  const days: { key: string; events: AuditEvent[] }[] = [];
  for (const event of events) {
    const key = istDateKey(event.at);
    const last = days.at(-1);
    if (last?.key === key) last.events.push(event);
    else days.push({ key, events: [event] });
  }
  return days;
}
