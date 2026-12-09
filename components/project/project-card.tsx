import Image from "next/image";
import Link from "next/link";
import { ProjectStatus } from "@/components/project/project-status";
import type { Project } from "@/lib/schema";

type ProjectCardProps = {
  project: Project;
  /** h3 under a section h2 (home), h2 when the list sits directly under the page h1 (/work). */
  headingLevel?: "h2" | "h3";
  /** `sizes` for the thumbnail; the default matches the 1 / 2 / 3 column grid. */
  imageSizes?: string;
};

const DEFAULT_SIZES = "(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw";

/**
 * Thumbnail (first screenshot, or a neutral metric panel when there is none),
 * then title, one-line summary and status. The whole card is clickable via a
 * stretched link on the title, so the accessible name stays the project title.
 * Hover only changes the border colour (CSS transition, off under reduced motion).
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
  imageSizes = DEFAULT_SIZES,
}: ProjectCardProps) {
  const Heading = headingLevel;
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-bg p-3 transition-colors duration-150 focus-within:border-fg/40 hover:border-fg/30 dark:bg-surface">
      <ProjectThumbnail project={project} sizes={imageSizes} />
      <div className="flex flex-1 flex-col gap-2 px-2 pt-4 pb-2">
        <Heading className="text-lg leading-snug font-semibold">
          <Link
            href={`/work/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="text-[0.9375rem] leading-relaxed text-muted">{project.summary}</p>
        <ProjectStatus status={project.status} className="mt-auto pt-2" />
      </div>
    </article>
  );
}

/** 16:10 thumbnail. Decorative in the card (the project page carries the described image). */
function ProjectThumbnail({ project, sizes }: { project: Project; sizes: string }) {
  const shot = project.screenshots[0];
  if (shot) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-control border border-border bg-surface">
        <Image src={shot.src} alt="" fill sizes={sizes} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div className="flex aspect-[16/10] flex-col items-start justify-end gap-1 rounded-control border border-border bg-surface p-5 dark:bg-bg">
      <span className="text-3xl leading-none font-semibold tracking-tight text-fg">
        {project.metric.value}
      </span>
      <span className="text-sm text-muted">{project.metric.label}</span>
    </div>
  );
}
