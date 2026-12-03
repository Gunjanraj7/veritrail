import { site } from "@/lib/site";

// Underlined so links don't rely on colour alone to stand out from the
// surrounding text (WCAG 1.4.1).
const linkClass =
  "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";

// The same small footer ships on all three portfolio projects (SPEC §0).
export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-6 py-8 text-sm text-muted">
        <span>{site.author}</span>
        <span aria-hidden="true">·</span>
        <a href={site.portfolioUrl} className={linkClass}>
          Part of my portfolio
        </a>
        <span aria-hidden="true">·</span>
        <a href={site.githubUrl} className={linkClass}>
          GitHub
        </a>
      </div>
    </footer>
  );
}
