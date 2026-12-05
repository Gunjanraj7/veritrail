import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";
import { hero } from "@/lib/case-study";
import { cn } from "@/lib/utils";

import { MockFrame } from "./mocks/mock-parts";
import { ReviewMock, reviewMockDescription } from "./mocks/review-mock";

/*
 * The headline is written as a tracked change, in the product's own diff
 * style: the problem struck out, the design's answer inserted. Screen readers
 * get the sentence as it finally reads instead of the edit marks.
 */
// One unit each from sm up, so neither phrase splits across lines.
const headlineChange =
  "rounded-lg px-2 [box-decoration-break:clone] decoration-2 sm:whitespace-nowrap sm:decoration-[3px]";

export function Hero() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <h1 className="max-w-5xl type-h1 text-balance sm:type-display">
        <span className="sr-only">Reviewers re-read only what changed.</span>
        <span aria-hidden="true">
          {/* Never "re-" at a line end: it reads as a typo. */}
          Reviewers <span className="whitespace-nowrap">re-read</span>{" "}
          <del className={cn(headlineChange, "bg-danger-subtle text-danger")}>
            the whole record
          </del>{" "}
          <ins
            className={cn(
              headlineChange,
              "bg-success-subtle text-success underline underline-offset-[0.15em]",
            )}
          >
            only what changed
          </ins>
          .
        </span>
      </h1>
      <p className="mt-8 max-w-2xl type-body-lg text-pretty text-muted">
        {hero.lede}
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/app" className={buttonStyles({ size: "lg" })}>
          Try the prototype
          <ArrowRight aria-hidden="true" />
        </Link>
        <p className="max-w-xs type-caption text-muted">{hero.disclaimer}</p>
      </div>
      <MockFrame description={reviewMockDescription} className="mt-16 sm:mt-20">
        <ReviewMock />
      </MockFrame>
    </div>
  );
}
