import Link from "next/link";
import type { ExperienceEntry, Project } from "@/lib/schema";

/**
 * Experience as ruled rows: dates in mono on the left, role, organisation and
 * detail on the right. `compact` drops the bullet points (About page).
 */
export function Timeline({
  entries,
  projectTitles,
  compact = false,
  headingLevel = "h3",
}: {
  entries: ExperienceEntry[];
  projectTitles: Record<string, Project["title"]>;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ol className="border-t border-fg">
      {entries.map((e) => (
        <li
          key={`${e.org}-${e.period}`}
          className="grid gap-x-8 gap-y-2 border-b border-border py-7 sm:grid-cols-[11rem_minmax(0,1fr)] md:py-9"
        >
          <p className="font-mono text-meta text-muted sm:pt-1.5">{e.period}</p>
          <div>
            <Heading className="font-serif text-h3 text-balance">{e.role}</Heading>
            <p className="mt-1 text-muted">
              {e.org}
              {e.via ? <> · via {e.via}</> : null}
            </p>
            {!compact ? (
              <ul className="mt-5 flex max-w-reading list-disc flex-col gap-2.5 pl-5 marker:text-muted">
                {e.bullets.map((b) => (
                  <li key={b} className="pl-1">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
            {e.projects.length ? (
              <p className="mt-4 text-[0.9375rem]">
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
          </div>
        </li>
      ))}
    </ol>
  );
}
