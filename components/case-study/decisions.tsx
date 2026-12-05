import { decisions } from "@/lib/case-study";

import { CaseSection } from "./case-section";
import { KeepIdsWhole } from "./keep-ids-whole";

const parts = [
  { key: "problem", label: "Problem" },
  { key: "decision", label: "Decision" },
  { key: "tradeOff", label: "Trade-off" },
] as const;

export function Decisions() {
  return (
    <CaseSection
      id="decisions"
      title="Key design decisions"
      lede={decisions.intro}
    >
      <ul className="border-b border-line">
        {decisions.items.map((item) => (
          <li
            key={item.title}
            className="grid gap-6 border-t border-line py-10 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12"
          >
            <h3 className="type-h4 text-balance">{item.title}</h3>
            <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
              {parts.map((part) => (
                <div key={part.key}>
                  <dt className="type-label text-muted">{part.label}</dt>
                  <dd className="mt-2 type-body-sm text-pretty">
                    <KeepIdsWhole text={item[part.key]} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </CaseSection>
  );
}
