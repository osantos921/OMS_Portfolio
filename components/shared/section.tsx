import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial section: a hairline rule, the heading in the left three columns
 * and the content in the right eight (desktop). Below `lg` the heading sits
 * above the content. `action` renders under the heading (e.g. "All projects").
 */
export function Section({
  id,
  title,
  action,
  children,
  wide = false,
  className,
}: {
  /** Used for the heading id and `aria-labelledby`. */
  id: string;
  title: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  /** Content spans the full 12 columns under the heading instead of 8 beside it. */
  wide?: boolean;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section aria-labelledby={headingId} className={cn("shell mt-20 md:mt-28", className)}>
      <div className="grid-page gap-y-6 border-t border-fg pt-5 md:pt-6">
        <div
          className={cn(
            wide
              ? "flex flex-wrap items-baseline justify-between gap-4 lg:col-span-12"
              : "lg:col-span-3",
          )}
        >
          <h2 id={headingId} className="font-serif text-h2 text-balance">
            {title}
          </h2>
          {action ? <div className={cn("text-[0.9375rem]", !wide && "mt-3")}>{action}</div> : null}
        </div>
        <div className={cn(wide ? "lg:col-span-12" : "lg:col-span-8 lg:col-start-5")}>
          {children}
        </div>
      </div>
    </section>
  );
}
