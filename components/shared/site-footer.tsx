import { site } from "@/lib/site";

const links = [
  { label: "Part of my portfolio", href: site.portfolioUrl },
  { label: "GitHub", href: site.githubUrl },
].filter((link): link is { label: string; href: string } => link.href !== null);

// The same small footer ships on all three portfolio projects (SPEC §0).
// The links leave the site, so they're plain <a> elements, not next/link.
export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-6 py-8 type-body-sm text-muted">
        <span>{site.author}</span>
        {links.map((link) => (
          <span key={link.label} className="contents">
            <span aria-hidden="true">·</span>
            <a
              href={link.href}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-current"
            >
              {link.label}
            </a>
          </span>
        ))}
      </div>
    </footer>
  );
}
