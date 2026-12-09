import Image from "next/image";
import Link from "next/link";
import { StackList } from "@/components/project/stack-list";
import { StatusLabel } from "@/components/project/status-label";
import type { Project } from "@/lib/schema";

/**
 * One "Selected work" entry: number, serif title, the problem in one line,
 * stack, year and status on the left; the first screenshot on the right. A
 * project without screenshots shows its key metric set large instead, so the
 * right column is never empty. The whole row is the link (stretched title
 * link), so there is one tab stop per project.
 */
export function FeaturedRow({
  project,
  index,
  priority = false,
}: {
  project: Project;
  index: number;
  priority?: boolean;
}) {
  const shot = project.screenshots[0];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative grid-page gap-y-8 border-b border-border py-10 md:py-14">
      <p
        aria-hidden="true"
        className="font-mono text-meta text-muted transition-colors duration-150 group-hover:text-accent lg:col-span-1 lg:pt-3"
      >
        {number}
      </p>

      <div className="flex flex-col lg:col-span-5">
        <h3 className="font-serif text-[clamp(1.875rem,1.4rem+1.6vw,2.75rem)] leading-[1.05] tracking-[-0.02em]">
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors duration-150 outline-none group-hover:text-accent after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-[34rem] text-lead text-muted">{project.summary}</p>
        <StackList stack={project.stack} className="mt-6" />
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-meta text-muted">
          <span className="font-mono">{project.year}</span>
          <StatusLabel status={project.status} />
        </p>
        <p
          aria-hidden="true"
          className="mt-8 hidden text-[0.9375rem] text-fg underline decoration-fg/30 underline-offset-[0.22em] transition-colors duration-150 group-hover:text-accent group-hover:decoration-accent lg:block"
        >
          Read the project →
        </p>
      </div>

      <div className="lg:col-span-6">
        {shot ? (
          <div className="overflow-hidden border border-border bg-surface">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 1200px) 552px, (min-width: 1024px) 46vw, 100vw"
              priority={priority}
              className="h-auto w-full"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-end border border-border p-6 md:p-8">
            <p className="font-serif text-[clamp(3.5rem,2rem+6vw,7rem)] leading-none tracking-[-0.03em]">
              {project.metric.value}
            </p>
            <p className="mt-3 font-mono text-meta text-muted">{project.metric.label}</p>
          </div>
        )}
      </div>
    </article>
  );
}
