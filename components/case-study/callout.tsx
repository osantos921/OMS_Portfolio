import { CircleAlert, Scale } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  decision: { icon: Scale, label: "Decision", bar: "border-l-accent" },
  status: { icon: CircleAlert, label: "Honest status", bar: "border-l-warn" },
} as const;

/** "Decision" and "Honest status" callout boxes (plan §12 CaseStudyLayout). */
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
  const Icon = v.icon;
  return (
    <aside
      aria-label={v.label}
      className={cn("my-8 rounded-card border border-l-4 border-border bg-surface p-5", v.bar)}
    >
      <p className="flex items-center gap-2 text-sm font-medium text-muted">
        <Icon className="size-4" aria-hidden="true" />
        {v.label}
      </p>
      {title ? <p className="mt-2 font-semibold text-fg">{title}</p> : null}
      <div className="mt-2 text-fg [&>p+p]:mt-3">{children}</div>
    </aside>
  );
}
