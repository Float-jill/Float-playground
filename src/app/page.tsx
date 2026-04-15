import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--pg-bg)] text-[var(--pg-fg)]">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-20">
        <p className="text-sm font-medium text-[var(--pg-muted)]">
          Next.js · TypeScript · Tailwind
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--pg-fg)]">
          Prototype Playground
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--pg-muted)]">
          A single repo for interactive experiments: shared Notion-inspired styles,
          routes under{" "}
          <code className="rounded bg-[var(--pg-elevated)] px-1.5 py-0.5 text-[0.9em] text-[var(--pg-fg)] ring-1 ring-[var(--pg-border)]">
            /prototypes
          </code>
          , and deploy previews to test ideas in the browser early.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/prototypes"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[var(--pg-fg)] px-5 text-sm font-medium text-[var(--pg-bg)] transition-opacity hover:opacity-90"
          >
            Open prototypes
          </Link>
          <a
            href="https://www.youtube.com/watch?v=s4HGbIhUgVo"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--pg-border)] bg-[var(--pg-elevated)] px-5 text-sm font-medium text-[var(--pg-fg)] transition-colors hover:bg-[var(--pg-hover)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            Video: Notion · Brian Lovin
          </a>
        </div>
        <p className="mt-12 text-xs text-[var(--pg-muted)]">
          Inspired by the workflow in{" "}
          <span className="text-[var(--pg-fg)]">
            How Notion designers ship live prototypes in minutes
          </span>
          —pair this app with Cursor and your AI coding agent for the full loop.
        </p>
      </main>
    </div>
  );
}
