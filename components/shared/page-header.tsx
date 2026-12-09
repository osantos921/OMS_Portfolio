import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The single h1 of a page: large serif title, optional standfirst, and an
 * optional aside that sits in the right-hand columns at desktop (photo,
 * facts). Everything stacks below `lg`.
 */
export function PageHeader({
  title,
  lead,
  above,
  aside,
  size = "display",
  className,
}: {
  title: ReactNode;
  /** Standfirst under the title. */
  lead?: ReactNode;
  /** Small line above the title, e.g. a breadcrumb. Not an eyebrow label. */
  above?: ReactNode;
  /** Right-hand column content at desktop. */
  aside?: ReactNode;
  /** `display` for landing-type pages, `title` for articles and indexes. */
  size?: "display" | "title";
  className?: string;
}) {
  return (
    <header className={cn("shell grid-page gap-y-10 pt-14 md:pt-24", className)}>
      <div className={cn(aside ? "lg:col-span-8" : "lg:col-span-10")}>
        {above ? <div className="mb-6 text-meta text-muted">{above}</div> : null}
        <h1
          className={cn(
            "font-serif text-balance",
            size === "display" ? "text-display" : "text-title",
          )}
        >
          {title}
        </h1>
        {lead ? (
          <div className="mt-6 max-w-reading text-lead text-muted md:mt-8 [&_a]:link">{lead}</div>
        ) : null}
      </div>
      {aside ? <div className="lg:col-span-3 lg:col-start-10">{aside}</div> : null}
    </header>
  );
}
