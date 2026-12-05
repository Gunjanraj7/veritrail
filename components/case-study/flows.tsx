import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { Avatar } from "@/components/ui/avatar";
import { userFlows, type Flow, type FlowStep } from "@/lib/case-study";
import { people } from "@/lib/people";
import { cn } from "@/lib/utils";

import { CaseSection } from "./case-section";

/*
 * Flow diagrams as ordered lists, not pictures: screen readers read the
 * steps in order, and the layout reflows, across on wide screens and down on
 * narrow ones. The arrows are decoration in the gaps between steps.
 */

export function Flows() {
  return (
    <CaseSection id="process" title="Process" lede={userFlows.intro}>
      <div className="flex flex-col gap-16">
        {userFlows.flows.map((flow) => (
          <FlowDiagram key={flow.id} flow={flow} />
        ))}
      </div>
    </CaseSection>
  );
}

function FlowDiagram({ flow }: { flow: Flow }) {
  const person = people[flow.personId];
  const branches = flow.branches ?? [];
  const forked = branches.length > 0;
  return (
    <section aria-labelledby={`flow-${flow.id}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`flow-${flow.id}`} className="type-h3">
          {flow.title}
        </h3>
        <p className="flex items-center gap-2 type-body-sm text-muted">
          <Avatar fullName={person.fullName} />
          {person.name}, {person.title}
        </p>
      </div>

      <ol
        className={cn(
          "mt-6 flex flex-col gap-8",
          forked
            ? // Three rows: the main steps share the middle one, so they're
              // the same height and centred on the fork, which spans all three.
              "lg:grid lg:grid-cols-[repeat(var(--steps),minmax(0,12rem))_minmax(0,1fr)] lg:grid-rows-[1fr_auto_1fr] lg:gap-x-10 lg:gap-y-0"
            : "lg:flex-row lg:gap-10 lg:*:flex-1",
        )}
        style={
          forked
            ? ({ "--steps": flow.steps.length } as CSSProperties)
            : undefined
        }
      >
        {flow.steps.map((step, i) => {
          const isDecision = forked && i === flow.steps.length - 1;
          return (
            <li
              key={step.title}
              className={cn("relative", forked && "lg:row-start-2")}
            >
              <StepBox
                number={i + 1}
                step={step}
                variant={isDecision ? "decision" : "step"}
              />
              {(i < flow.steps.length - 1 || forked) && (
                <Connector breakpoint="lg" />
              )}
            </li>
          );
        })}

        {forked && (
          <li className="min-w-0 lg:row-span-3">
            {/* The vertical rule on the left is the fork the decision feeds into. */}
            <ul className="flex flex-col gap-8 lg:gap-6 lg:border-l-2 lg:border-line-strong lg:pl-8">
              {branches.map((branch) => (
                <li key={branch.label}>
                  <p className="type-label text-muted">{branch.label}</p>
                  <ol className="mt-2 flex flex-col gap-8 sm:flex-row sm:gap-10 sm:*:flex-1">
                    {branch.steps.map((step, i) => (
                      <li key={step.title} className="relative">
                        <StepBox step={step} variant="step" />
                        {i < branch.steps.length - 1 && (
                          <Connector breakpoint="sm" />
                        )}
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ul>
          </li>
        )}
      </ol>
    </section>
  );
}

function StepBox({
  number,
  step,
  variant,
}: {
  /** Steps on the main path are numbered; steps inside a branch aren't. */
  number?: number;
  step: FlowStep;
  /** A decision gets a dashed outline: it's a fork, not an action. */
  variant: "step" | "decision";
}) {
  return (
    <div
      className={cn(
        "flex h-full gap-3 rounded-lg border bg-surface p-4",
        variant === "decision"
          ? "border-dashed border-line-strong"
          : "border-line",
      )}
    >
      {number !== undefined && (
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle type-caption font-semibold text-accent tabular-nums">
          {number}
        </span>
      )}
      <div className="min-w-0">
        <p className="type-label">{step.title}</p>
        {step.detail && (
          <p className="mt-0.5 type-caption text-muted">{step.detail}</p>
        )}
      </div>
    </div>
  );
}

/** An arrow in the gap after a step: down while stacked, across once the row fits. */
function Connector({ breakpoint }: { breakpoint: "sm" | "lg" }) {
  const across = breakpoint === "lg" ? "hidden lg:block" : "hidden sm:block";
  const down = breakpoint === "lg" ? "lg:hidden" : "sm:hidden";
  return (
    <>
      <ArrowDown
        aria-hidden="true"
        className={cn(
          "absolute -bottom-7 left-5 size-5 text-line-strong",
          down,
        )}
      />
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 -right-8 size-5 -translate-y-1/2 text-line-strong",
          across,
        )}
      />
    </>
  );
}
