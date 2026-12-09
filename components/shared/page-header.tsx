import type { ReactNode } from "react";

/** The single h1 of a page, with an optional mono eyebrow and lead paragraph. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4">
      {eyebrow ? <p className="font-mono text-meta text-muted">{eyebrow}</p> : null}
      <h1 className="text-display text-balance">{title}</h1>
      {children ? <div className="max-w-reading text-lg text-muted">{children}</div> : null}
    </header>
  );
}
