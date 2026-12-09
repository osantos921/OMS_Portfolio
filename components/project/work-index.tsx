import Link from "next/link";
import { ProjectCard } from "@/components/project/project-card";
import { PageHeader } from "@/components/shared/page-header";
import { categories, getProjects } from "@/lib/content";
import type { Category } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * /work list, shared by /work and the pre-rendered category pages that
 * middleware.ts rewrites /work?category=<x> to. Filtering is plain links:
 * shareable URLs, works without JS, no client state.
 */
export function WorkIndex({ category }: { category?: Category }) {
  const projects = getProjects(category);
  const filters = [{ value: undefined, label: "All" }, ...categories];

  return (
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <PageHeader title="Projects">
        <p>
          Production systems, shipped products and honest works in progress. Each one has a written
          reason behind it.
        </p>
      </PageHeader>

      <nav aria-label="Filter by category" className="mt-10">
        <ul className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f.value === category;
            return (
              <li key={f.label}>
                <Link
                  href={f.value ? `/work?category=${f.value}` : "/work"}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-9 items-center rounded-control border px-3.5 text-sm transition-colors",
                    active
                      ? "border-fg bg-fg text-bg"
                      : "border-border bg-bg text-fg hover:border-fg/40",
                  )}
                >
                  {f.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="sr-only" aria-live="polite">
        {projects.length} projects shown
      </p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-testid="project-list">
        {projects.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
