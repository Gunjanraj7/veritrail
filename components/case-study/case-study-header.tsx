import Link from "next/link";

import { buttonStyles } from "@/components/ui/button-styles";
import { caseStudySections } from "@/lib/case-study";

/**
 * Sticky, so the way into the prototype is always one click away on a long
 * page. Section links appear where there's room for them; on small screens
 * the page is simply read top to bottom.
 */
export function CaseStudyHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-sm type-h4"
        >
          <LogoMark />
          Veritrail
        </Link>
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="flex gap-5">
            {caseStudySections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="rounded-sm type-body-sm text-muted transition-colors hover:text-ink"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/app"
          className={buttonStyles({ size: "sm", className: "ml-auto" })}
        >
          Open prototype
        </Link>
      </div>
    </header>
  );
}

/** The favicon's mark: a check-shaped V on the accent. */
function LogoMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7">
      <rect width="32" height="32" rx="7" className="fill-accent" />
      <path
        d="M9.5 10.5 16 22l6.5-11.5"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-accent"
      />
    </svg>
  );
}
