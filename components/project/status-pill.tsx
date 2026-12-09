import type { Status } from "@/lib/schema";
import { cn } from "@/lib/utils";

const config: Record<Status, { label: string; dot: string }> = {
  shipped: { label: "Shipped", dot: "bg-ok" },
  "in-production": { label: "In production", dot: "bg-ok" },
  "pre-release": { label: "Pre-release", dot: "bg-warn" },
  paused: { label: "Paused", dot: "bg-muted" },
};

/** Colour plus a text label, never colour alone (plan §12). */
export function StatusPill({ status, className }: { status: Status; className?: string }) {
  const { label, dot } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-[0.75rem] font-medium whitespace-nowrap text-fg",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dot)} />
      <span>
        <span className="sr-only">Status: </span>
        {label}
      </span>
    </span>
  );
}
