import { Info } from "lucide-react";

import { hero, overview } from "@/lib/case-study";

import { CaseSection } from "./case-section";

export function Overview() {
  return (
    <CaseSection id="overview" title="Overview">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex max-w-2xl flex-col gap-5 type-body-lg text-pretty">
          {overview.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="flex flex-col gap-8">
          <dl className="divide-y divide-line border-y border-line">
            {overview.facts.map((fact) => (
              <div
                key={fact.term}
                className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="type-label text-muted">{fact.term}</dt>
                <dd className="type-body">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="flex gap-3 type-body-sm text-muted">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {hero.disclaimer}
          </p>
        </div>
      </div>
    </CaseSection>
  );
}
