import { TextLink } from "@/components/ui/text-link";
import { site } from "@/lib/site";

// The same small footer ships on all three portfolio projects (SPEC §0).
export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-6 py-8 type-body-sm text-muted">
        <span>{site.author}</span>
        <span aria-hidden="true">·</span>
        <TextLink href={site.portfolioUrl} tone="ink">
          Part of my portfolio
        </TextLink>
        <span aria-hidden="true">·</span>
        <TextLink href={site.githubUrl} tone="ink">
          GitHub
        </TextLink>
      </div>
    </footer>
  );
}
