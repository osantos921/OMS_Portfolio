import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getCaseStudies, getProject } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "Long-form write-ups: Postgres row-level security for a multi-tenant Fastify API, explainable AI resume scoring, and a zero-downtime identity migration.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getCaseStudies();
  return (
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <PageHeader eyebrow="Case studies" title="How the hard parts were decided">
        <p>Long-form pieces on the problems that shaped each system, and what they cost.</p>
      </PageHeader>
      <ul className="mt-12 flex max-w-reading flex-col gap-6">
        {studies.map((c) => (
          <li
            key={c.slug}
            className="relative rounded-card border border-border p-6 transition-[border-color,transform] duration-150 focus-within:border-accent hover:border-accent motion-safe:hover:-translate-y-px"
          >
            <p className="font-mono text-meta text-muted">
              {getProject(c.project)?.title} · {c.readingMinutes} min read
            </p>
            <h2 className="mt-2 text-h3">
              <Link
                href={`/case-studies/${c.slug}`}
                className="outline-none after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
              >
                {c.title}
              </Link>
            </h2>
            <p className="mt-2 text-muted">{c.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
