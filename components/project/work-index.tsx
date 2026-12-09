import Link from "next/link";
import { StatusLabel } from "@/components/project/status-label";
import { PageHeader } from "@/components/shared/page-header";
import { categories, categoryLabel, getProjects } from "@/lib/content";
import type { Category, Project } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * /work as a table of contents: year · title · category · status in ruled
 * rows. Shared by /work and the pre-rendered category pages that
 * middleware.ts rewrites /work?category=<x> to. Filtering is plain links:
 * shareable URLs, works without JS, no client state.
 */
export function WorkIndex({ category }: { category?: Category }) {
  const projects = getProjects(category);
  const filters = [{ value: undefined, label: "All" }, ...categories];

  return (
    <>
      <PageHeader
        size="title"
        title="Projects"
        lead={
          <p>
            Production systems, shipped products and honest works-in-progress. Each one has a
            written reason behind it.
          </p>
        }
      />

      <div className="shell mt-14 md:mt-20">
        <nav aria-label="Filter by category">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
            {filters.map((f) => {
              const active = f.value === category;
              return (
                <li key={f.label}>
                  <Link
                    href={f.value ? `/work?category=${f.value}` : "/work"}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "py-1 underline-offset-[0.4em] transition-colors duration-150 hover:text-fg",
                      active
                        ? "text-fg underline decoration-accent decoration-[1.5px]"
                        : "text-muted hover:underline hover:decoration-fg/30",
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

        {/* Column labels for sighted users; each row repeats them for screen readers. */}
        <div
          aria-hidden="true"
          className="mt-10 hidden grid-cols-12 gap-x-8 border-b border-fg pb-3 text-meta text-muted md:grid"
        >
          <span className="col-span-2">Year</span>
          <span className="col-span-5">Project</span>
          <span className="col-span-3">Category</span>
          <span className="col-span-2 text-right">Status</span>
        </div>
        <ol className="mt-8 border-t border-fg md:mt-0 md:border-t-0" data-testid="project-list">
          {projects.map((p) => (
            <li key={p.slug}>
              <WorkRow project={p} />
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

function WorkRow({ project }: { project: Project }) {
  return (
    <article className="group relative grid grid-cols-1 gap-y-2 border-b border-border py-5 transition-colors duration-150 hover:bg-surface md:grid-cols-12 md:gap-x-8 md:py-6">
      <div className="md:col-span-5 md:col-start-3 md:row-start-1">
        <h2 className="font-serif text-[1.5rem] leading-tight tracking-[-0.01em]">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors duration-150 outline-none group-hover:text-accent after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-1.5 text-[0.9375rem] text-muted">{project.summary}</p>
      </div>
      <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-meta md:contents">
        <div className="md:col-span-2 md:col-start-1 md:row-start-1 md:pt-2">
          <dt className="sr-only">Year</dt>
          <dd className="font-mono text-muted">{project.year}</dd>
        </div>
        <div className="md:col-span-3 md:col-start-8 md:row-start-1 md:pt-2">
          <dt className="sr-only">Category</dt>
          <dd className="text-muted">{categoryLabel(project.category)}</dd>
        </div>
        <div className="md:col-span-2 md:col-start-11 md:row-start-1 md:pt-2 md:text-right">
          <dt className="sr-only">Status</dt>
          <dd>
            <StatusLabel status={project.status} srPrefix={false} />
          </dd>
        </div>
      </dl>
    </article>
  );
}
