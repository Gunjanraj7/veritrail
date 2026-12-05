import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";
import { prototype } from "@/lib/case-study";

import { CaseSection } from "./case-section";
import { KeepIdsWhole } from "./keep-ids-whole";
import { MockFrame } from "./mocks/mock-parts";
import { QueueMock, queueMockDescription } from "./mocks/queue-mock";

/**
 * A static preview rather than the live app in an iframe: an embed would
 * load the whole prototype, start its tour inside the frame and slow this
 * page down. Three short tasks give a recruiter a route through it.
 */
export function PrototypePreview() {
  return (
    <CaseSection
      id="prototype"
      title="Try the prototype"
      lede={prototype.intro}
    >
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h3 className="type-h4">In about a minute</h3>
          <ol className="mt-4 flex flex-col gap-4">
            {prototype.tasks.map((task, i) => (
              <li key={task} className="flex gap-3 type-body">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle type-caption font-semibold text-accent tabular-nums">
                  {i + 1}
                </span>
                {/* One flex item: the text and its ID spans wrap together. */}
                <span>
                  <KeepIdsWhole text={task} />
                </span>
              </li>
            ))}
          </ol>
          <Link
            href="/app"
            className={buttonStyles({ size: "lg", className: "mt-8" })}
          >
            Open the prototype
            <ArrowRight aria-hidden="true" />
          </Link>
          <p className="mt-3 type-caption text-muted">{prototype.note}</p>
        </div>
        <MockFrame description={queueMockDescription} height="short">
          <QueueMock />
        </MockFrame>
      </div>
    </CaseSection>
  );
}
