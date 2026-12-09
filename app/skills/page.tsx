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
    <>
      <PageHeader
        size="title"
        title="Skills, each with its proof"
        lead={<p>Only what a project backs up. Every skill links to the work that shows it.</p>}
      />
      <div className="shell mt-14 grid gap-x-12 gap-y-16 md:mt-20 lg:grid-cols-2">
        {getSkills().map((g) => (
          <section key={g.group} aria-labelledby={`skills-${g.group}`}>
            <div className="border-b border-fg pb-3">
              <h2 id={`skills-${g.group}`} className="font-serif text-h2">
                {g.group}
              </h2>
              {g.note ? <p className="mt-1 text-[0.9375rem] text-muted">{g.note}</p> : null}
            </div>
            <ul>
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="grid gap-x-6 gap-y-0.5 border-b border-border py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
                >
                  <span>{s.name}</span>
                  <span className="text-[0.9375rem] sm:text-right">
                    {s.proof.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 ? <span className="text-muted">, </span> : null}
                        <Link className="link-muted" href={`/work/${slug}`}>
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
    </>
  );
}
