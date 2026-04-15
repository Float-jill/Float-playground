import Link from "next/link";

type SiteHeaderProps = {
  title?: string;
  backHref?: string;
  backLabel?: string;
};

export function SiteHeader({
  title = "Prototype Playground",
  backHref = "/",
  backLabel = "Home",
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--pg-border)] bg-[var(--pg-surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href={backHref}
            className="shrink-0 text-sm text-[var(--pg-muted)] transition-colors hover:text-[var(--pg-fg)]"
          >
            ← {backLabel}
          </Link>
          <span className="hidden h-4 w-px bg-[var(--pg-border)] sm:block" />
          <span className="truncate text-sm font-medium text-[var(--pg-fg)]">
            {title}
          </span>
        </div>
        <Link
          href="https://vercel.com/new"
          className="shrink-0 rounded-md border border-[var(--pg-border)] bg-[var(--pg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--pg-fg)] transition-colors hover:bg-[var(--pg-hover)]"
          target="_blank"
          rel="noopener noreferrer"
        >
          Deploy
        </Link>
      </div>
    </header>
  );
}
