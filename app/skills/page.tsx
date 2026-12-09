import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getProjects, getSkills } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Skills",
  description:
    "C#, .NET, SQL Server, PostgreSQL RLS, React, TypeScript, Supabase and more: each skill linked to the project that proves it.",
  path: "/skills",
});

export default function SkillsPage() {
  const titles = Object.fromEntries(getProjects().map((p) => [p.slug, p.title]));
  return (
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <PageHeader eyebrow="Skills" title="Skills, each with its proof">
        <p>Only what a project backs up. Every skill links to the work that shows it.</p>
      </PageHeader>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {getSkills().map((g) => (
          <section
            key={g.group}
            aria-labelledby={`skills-${g.group}`}
            className="rounded-card border border-border p-6"
          >
            <h2 id={`skills-${g.group}`} className="text-h3">
              {g.group}
            </h2>
            {g.note ? <p className="mt-1 text-sm text-muted">{g.note}</p> : null}
            <ul className="mt-4 flex flex-col divide-y divide-border">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <span>{s.name}</span>
                  <span className="shrink-0 text-sm sm:text-right">
                    {s.proof.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 ? <span className="text-muted">, </span> : null}
                        <Link className="link" href={`/work/${slug}`}>
                          {titles[slug] ?? slug}
                        </Link>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
