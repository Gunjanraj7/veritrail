// No "use client": it needs an onFinish callback, so only client components
// render it (see segmented-control.tsx).

import { Popover } from "radix-ui";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type TourStep = {
  /** data-tour values to point at, in order of preference. */
  targets: readonly string[];
  title: string;
  body: string;
};

const steps: readonly TourStep[] = [
  {
    targets: ["view-as"],
    title: "Try every role",
    body: "Switch between Scientist, Reviewer and Auditor at any time. Each one has its own queue and its own actions.",
  },
  {
    targets: ["hero-record", "queue-table"],
    title: "Start with VT-0142",
    body: "Open a record to see exactly what changed since its last version. VT-0142 is on its third version, so it’s a good place to start.",
  },
  {
    targets: ["audit-link"],
    title: "Every action is traced",
    body: "The audit trail tells each record’s story: who did what, when and why. Filter it, switch to a table, or export it to CSV.",
  },
  {
    targets: ["reset"],
    title: "Experiment freely",
    body: "Your changes are saved in this browser. Reset puts every record back to where it started.",
  },
];

function findTarget(targets: readonly string[]): HTMLElement | null {
  for (const target of targets) {
    const element = document.querySelector<HTMLElement>(
      `[data-tour="${target}"]`,
    );
    if (element) return element;
  }
  return null;
}

/**
 * A short first-visit tour: four cards, each pointing at part of the page.
 * It's a Radix Popover (role="dialog", Esc closes it, focus moves into it)
 * that stays non-modal, so the page remains usable around it.
 */
export function GuidedTour({ onFinish }: { onFinish: () => void }) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === steps.length - 1;
  const nextButton = useRef<HTMLButtonElement>(null);

  // A "virtual" anchor: Radix measures it whenever it positions the card, and
  // it finds the step's element at that moment. So the tour needs no wrapper
  // around the things it points at, just a data-tour attribute on them.
  // contextElement lets Radix follow that element when the page scrolls.
  const anchor = useMemo(() => {
    const measurable = {
      getBoundingClientRect: () =>
        findTarget(step.targets)?.getBoundingClientRect() ?? new DOMRect(),
      get contextElement() {
        return findTarget(step.targets) ?? undefined;
      },
    };
    return { current: measurable };
  }, [step.targets]);

  // Outline the element being explained and bring it into view.
  useEffect(() => {
    const target = findTarget(step.targets);
    if (!target) return;
    target.setAttribute("data-tour-active", "");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    return () => target.removeAttribute("data-tour-active");
  }, [step.targets]);

  return (
    <Popover.Root
      open
      // Esc and a click outside both end the tour, like any popover.
      onOpenChange={(open) => {
        if (!open) onFinish();
      }}
    >
      <Popover.Anchor virtualRef={anchor} />
      <Popover.Portal>
        <Popover.Content
          side="bottom"
          align="start"
          sideOffset={12}
          collisionPadding={16}
          // Focus "Next" rather than the first button ("Skip tour"), so
          // pressing Enter moves forward.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            nextButton.current?.focus();
          }}
          className="z-40 w-80 rounded-lg border border-line bg-surface p-5 shadow-lg data-[state=open]:animate-pop-in"
        >
          <p className="type-eyebrow text-muted">
            Tour · {index + 1} of {steps.length}
          </p>
          <Popover.Title className="mt-2 type-h4">{step.title}</Popover.Title>
          <Popover.Description className="mt-1 type-body-sm text-muted">
            {step.body}
          </Popover.Description>
          <div className="mt-5 flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onFinish}>
              Skip tour
            </Button>
            <div className="ml-auto flex gap-2">
              {index > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setIndex(index - 1);
                    // Back disappears on the first step: keep focus in the card.
                    if (index === 1) nextButton.current?.focus();
                  }}
                >
                  Back
                </Button>
              )}
              <Button
                ref={nextButton}
                size="sm"
                onClick={() => (isLast ? onFinish() : setIndex(index + 1))}
              >
                {isLast ? "Done" : "Next"}
              </Button>
            </div>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
