import type { Status } from "@/lib/schema";
import { cn } from "@/lib/utils";

const config: Record<Status, { label: string; dot: string }> = {
  shipped: { label: "Shipped", dot: "bg-ok" },
  "in-production": { label: "In production", dot: "bg-ok" },
  "pre-release": { label: "Pre-release", dot: "bg-warn" },
  paused: { label: "Paused", dot: "bg-muted" },
};

/** Small text with a 6px dot. The dot is decorative; the label carries the meaning. */
export function StatusLabel({
  status,
  srPrefix = true,
  className,
}: {
  status: Status;
  /** Prefix "Status:" for screen readers. Turn off when a visible or sr-only <dt> already says it. */
  srPrefix?: boolean;
  className?: string;
}) {
  const { label, dot } = config[status];
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}>
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", dot)} />
      <span>
        {srPrefix ? <span className="sr-only">Status: </span> : null}
        {label}
      </span>
    </span>
  );
}
