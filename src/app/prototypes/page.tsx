import Link from "next/link";
import { PlaygroundShell } from "@/components/playground/playground-shell";

const prototypes = [
  {
    slug: "demo",
    name: "Demo",
    description:
      "Starter screen with a simple interactive widget. Duplicate this folder to begin a new experiment.",
  },
];

export default function PrototypesIndexPage() {
  return (
    <PlaygroundShell
      title="Prototypes"
      backHref="/"
      backLabel="Playground"
    >
      <div className="space-y-2">
        <p className="text-sm text-[var(--pg-muted)]">
          Namespaced routes under{" "}
          <code className="rounded bg-[var(--pg-elevated)] px-1.5 py-0.5 text-[13px] text-[var(--pg-fg)]">
            /prototypes/&lt;name&gt;
          </code>
          . Add a folder and link it here.
        </p>
        <ul className="mt-6 divide-y divide-[var(--pg-border)] rounded-lg border border-[var(--pg-border)] bg-[var(--pg-elevated)]">
          {prototypes.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/prototypes/${p.slug}`}
                className="block px-4 py-4 transition-colors hover:bg-[var(--pg-hover)] sm:px-5"
              >
                <div className="font-medium text-[var(--pg-fg)]">{p.name}</div>
                <p className="mt-1 text-sm text-[var(--pg-muted)]">
                  {p.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PlaygroundShell>
  );
}
