import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  decision: { label: "Decision", rule: "border-accent" },
  status: { label: "Honest status", rule: "border-fg" },
} as const;

/** "Decision" and "Honest status" notes: a left rule and a small label, no box. */
export function Callout({
  type = "decision",
  title,
  children,
}: {
  type?: keyof typeof variants;
  title?: string;
  children: ReactNode;
}) {
  const v = variants[type];
  return (
    <aside aria-label={v.label} className={cn("my-10 border-l-2 py-1 pl-5 md:pl-6", v.rule)}>
      <p className="text-meta font-medium text-muted">{v.label}</p>
      {title ? <p className="mt-2 font-serif text-h3">{title}</p> : null}
      <div className="mt-2 text-fg [&>p+p]:mt-3">{children}</div>
    </aside>
  );
}
