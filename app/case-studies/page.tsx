import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getCaseStudies, getProject } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/text";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Long-form write-ups: Postgres row-level security for a multi-tenant Fastify API, explainable AI resume scoring, and a zero-downtime identity migration.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getCaseStudies();
  return (
    <>
      <PageHeader
        size="title"
        title="How the hard parts were decided"
        lead={<p>Long-form pieces on the problems that shaped each system, and what they cost.</p>}
      />
      <div className="shell mt-14 md:mt-20">
        <ol className="border-t border-fg">
          {studies.map((c, i) => (
            <li key={c.slug}>
              <article className="group relative grid-page gap-y-3 border-b border-border py-8 transition-colors duration-150 hover:bg-surface md:py-10">
                <p
                  aria-hidden="true"
                  className="font-mono text-meta text-muted lg:col-span-1 lg:pt-2"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="lg:col-span-7">
                  <h2 className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight tracking-[-0.015em] text-balance">
                    <Link
                      href={`/case-studies/${c.slug}`}
                      className="transition-colors duration-150 outline-none group-hover:text-accent after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                    >
                      {c.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-reading text-muted">{c.description}</p>
                </div>
                <p className="text-meta text-muted lg:col-span-3 lg:col-start-10 lg:pt-2 lg:text-right">
                  {getProject(c.project)?.title}
                  <span aria-hidden="true"> · </span>
                  <time dateTime={c.published}>{formatDate(c.published)}</time>
                  <span aria-hidden="true"> · </span>
                  {c.readingMinutes} min read
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
