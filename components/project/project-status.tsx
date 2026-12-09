import type { Status } from "@/lib/schema";
import { cn } from "@/lib/utils";

const config: Record<Status, { label: string; dot: string }> = {
  shipped: { label: "Shipped", dot: "bg-ok" },
  "in-production": { label: "In production", dot: "bg-ok" },
  "pre-release": { label: "Pre-release", dot: "bg-warn" },
  paused: { label: "Paused", dot: "bg-muted" },
};

/**
 * Project status as small text with a 6px coloured dot. Colour is never the
 * only signal: the label is always visible, and screen readers hear
 * "Status: <label>".
 */
export function ProjectStatus({ status, className }: { status: Status; className?: string }) {
  const { label, dot } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm whitespace-nowrap text-muted",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", dot)} />
      <span>
        <span className="sr-only">Status: </span>
        {label}
      </span>
    </span>
  );
}
