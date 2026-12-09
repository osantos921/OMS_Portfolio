import type { ReactNode } from "react";

/** The single h1 of a page, with an optional lead paragraph. */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="flex flex-col gap-4">
      <h1 className="text-display text-balance">{title}</h1>
      {children ? <div className="max-w-reading text-lg text-muted">{children}</div> : null}
    </header>
  );
}
