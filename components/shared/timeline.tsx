import Link from "next/link";
import type { ExperienceEntry, Project } from "@/lib/schema";

/** Vertical line with a small dot per role; period in muted sans. */
export function Timeline({
  entries,
  projectTitles,
  compact = false,
}: {
  entries: ExperienceEntry[];
  projectTitles: Record<string, Project["title"]>;
  compact?: boolean;
}) {
  return (
    <ol className="relative border-l border-border">
      {entries.map((e) => (
        <li key={`${e.org}-${e.period}`} className="relative pb-10 pl-6 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute top-2 -left-[5px] size-2.5 rounded-full border-2 border-bg bg-fg"
          />
          <p className="text-sm text-muted">{e.period}</p>
          <h3 className="mt-1 text-h3">
            {e.role}
            <span className="font-normal text-muted"> · {e.org}</span>
          </h3>
          {e.via ? <p className="text-sm text-muted">via {e.via}</p> : null}
          {!compact ? (
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 marker:text-muted">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : null}
          {e.projects.length ? (
            <p className="mt-3 text-sm">
              <span className="text-muted">Projects: </span>
              {e.projects.map((slug, i) => (
                <span key={slug}>
                  {i > 0 ? ", " : ""}
                  <Link className="link" href={`/work/${slug}`}>
                    {projectTitles[slug] ?? slug}
                  </Link>
                </span>
              ))}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
