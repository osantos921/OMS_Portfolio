import Link from "next/link";
import { StatusPill } from "@/components/project/status-pill";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/schema";

/**
 * Title, one-line problem, mono stack chips, one metric, status pill.
 * Hover: border goes to accent and a 1 px lift. No scale, no glow (plan §12).
 * The whole card is clickable through a stretched link on the title.
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col gap-4 rounded-card border border-border bg-bg p-6 transition-[border-color,transform] duration-150 focus-within:border-accent hover:border-accent motion-safe:hover:-translate-y-px">
      <div className="flex items-start justify-between gap-3">
        <Heading className="text-h3">
          <Link
            href={`/work/${project.slug}`}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </Heading>
        <StatusPill status={project.status} />
      </div>
      <p className="text-muted">{project.summary}</p>
      <p className="mt-auto flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold tracking-tight">
          {project.metric.value}
        </span>
        <span className="font-mono text-meta text-muted">{project.metric.label}</span>
      </p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
        {project.stack.map((s) => (
          <li key={s}>
            <Badge variant="mono">{s}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
