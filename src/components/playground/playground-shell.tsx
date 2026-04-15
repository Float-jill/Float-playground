import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";

type PlaygroundShellProps = {
  children: ReactNode;
  title?: string;
  backHref?: string;
  backLabel?: string;
};

export function PlaygroundShell({
  children,
  title,
  backHref,
  backLabel,
}: PlaygroundShellProps) {
  return (
    <div className="flex min-h-full flex-col bg-[var(--pg-bg)] text-[var(--pg-fg)]">
      <SiteHeader title={title} backHref={backHref} backLabel={backLabel} />
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </div>
    </div>
  );
}
