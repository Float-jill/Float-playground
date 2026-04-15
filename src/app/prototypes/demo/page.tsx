"use client";

import { useState } from "react";
import { PlaygroundShell } from "@/components/playground/playground-shell";

export default function DemoPrototypePage() {
  const [playing, setPlaying] = useState(false);

  return (
    <PlaygroundShell
      title="Demo · Interactive widget"
      backHref="/prototypes"
      backLabel="All prototypes"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <section className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--pg-fg)]">
            Podcast player (placeholder)
          </h1>
          <p className="text-sm leading-relaxed text-[var(--pg-muted)]">
            This route is a template for experiments: ship something small, click
            around in the browser, and deploy a preview so the design meets reality
            early—similar to the workflow described in Brian Lovin&apos;s talk on
            Notion&apos;s prototype playground.
          </p>
          <div className="rounded-xl border border-[var(--pg-border)] bg-[var(--pg-elevated)] p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--pg-fg)] text-[var(--pg-bg)] transition-transform active:scale-95"
                aria-pressed={playing}
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? "❚❚" : "▶"}
              </button>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium text-[var(--pg-fg)]">
                  Episode title goes here
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--pg-border)]">
                  <div
                    className="h-full rounded-full bg-[var(--pg-accent)] transition-all duration-[3s] ease-linear"
                    style={{
                      width: playing ? "100%" : "12%",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <aside className="rounded-lg border border-dashed border-[var(--pg-border)] bg-[var(--pg-surface)] p-4 text-sm text-[var(--pg-muted)]">
          <p className="font-medium text-[var(--pg-fg)]">Checklist</p>
          <ul className="mt-3 list-inside list-disc space-y-2">
            <li>Copy <code className="text-[var(--pg-fg)]">demo</code> to a new folder</li>
            <li>Register it in <code className="text-[var(--pg-fg)]">prototypes/page.tsx</code></li>
            <li>Push a branch and open a Vercel preview</li>
          </ul>
        </aside>
      </div>
    </PlaygroundShell>
  );
}
