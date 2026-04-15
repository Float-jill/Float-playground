import type { ReactNode } from "react";

export default function PrototypesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full bg-[var(--pg-bg)] text-[var(--pg-fg)]">{children}</div>
  );
}
