import {
  FileDiff,
  History,
  Route,
  Signature,
  type LucideIcon,
} from "lucide-react";

import { problem, type PainPointId } from "@/lib/case-study";
import { roleLabels } from "@/lib/people";

import { CaseSection } from "./case-section";

const painIcons: Record<PainPointId, LucideIcon> = {
  "what-changed": FileDiff,
  "where-is-it": Route,
  "what-am-i-signing": Signature,
  "what-happened": History,
};

/**
 * Each pain point is the question someone in that role is left asking, with
 * the part of the design that answers it alongside, so the problem and the
 * solution can be read together.
 */
export function Problem() {
  return (
    <CaseSection id="problem" title="The problem" lede={problem.intro}>
      <ul className="border-b border-line">
        {problem.painPoints.map((point) => {
          const Icon = painIcons[point.id];
          return (
            <li
              key={point.id}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h3 className="type-h3">{point.question}</h3>
                <p className="mt-1 type-label text-muted">
                  {roleLabels[point.role]}
                </p>
                <p className="mt-3 type-body text-pretty">{point.detail}</p>
              </div>
              <div className="md:pt-1.5">
                <p className="type-label text-accent">In Veritrail</p>
                <p className="mt-2 type-body text-pretty text-muted">
                  {point.answer}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-16 max-w-3xl border-l-4 border-accent pl-6 type-h3 text-balance">
        {problem.howMightWe}
      </p>
    </CaseSection>
  );
}
