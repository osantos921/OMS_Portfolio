import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/case-study/callout";
import { Toc } from "@/components/case-study/toc";
import { ProjectScreenshots } from "@/components/project/project-screenshots";
import { ProjectSections, projectSectionToc } from "@/components/project/project-sections";
import { ProjectStatus } from "@/components/project/project-status";
import { Separator } from "@/components/ui/separator";
import { categoryLabel, getCaseStudy, getProject, getProjects } from "@/lib/content";
import { buildMetadata, jsonLdString, softwareApplicationJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.summary,
    path: `/work/${p.slug}`,
    ogImage: `/work/${p.slug}/opengraph-image`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const caseStudy = project.links.caseStudy ? getCaseStudy(project.links.caseStudy) : undefined;

  return (
    <article className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(softwareApplicationJsonLd(project)) }}
      />
      <nav aria-label="Breadcrumb">
        <p className="text-sm text-muted">
          <Link href="/work" className="link">
            Work
          </Link>{" "}
          / {categoryLabel(project.category)} · {project.year}
        </p>
      </nav>
      <h1 className="mt-4 text-display text-balance">{project.title}</h1>
      <p className="mt-6 max-w-reading text-lg text-muted">{project.summary}</p>

      <dl className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-8">
        <div>
          <dt className="sr-only">Status</dt>
          <dd>
            <ProjectStatus status={project.status} />
          </dd>
        </div>
        <div>
          <dt className="sr-only">Key metric</dt>
          <dd>
            <span className="font-semibold text-fg">{project.metric.value}</span>{" "}
            <span className="text-muted">{project.metric.label}</span>
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="sr-only">Stack</dt>
          <dd className="font-mono text-[0.8125rem] text-muted">{project.stack.join(" · ")}</dd>
        </div>
      </dl>

      {(project.links.live || project.links.repo || caseStudy) && !project.confidential ? (
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {project.links.live ? (
            <li>
              <a
                className="inline-flex items-center gap-1 link"
                href={project.links.live}
                rel="noopener"
              >
                Live site <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          ) : null}
          {project.links.repo ? (
            <li>
              <a
                className="inline-flex items-center gap-1 link"
                href={project.links.repo}
                rel="noopener"
              >
                Source code <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          ) : null}
          {caseStudy ? (
            <li>
              <Link className="link" href={`/case-studies/${caseStudy.slug}`}>
                Read the case study
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}

      {project.confidential ? (
        <p className="mt-6 inline-flex items-center gap-2 rounded-control border border-border bg-surface px-3 py-2 text-sm text-muted">
          <Lock className="size-4" aria-hidden="true" />
          Internal employer work: details kept generic, no screenshots or source.
        </p>
      ) : null}

      <ProjectScreenshots shots={project.screenshots} />

      <Separator className="my-12" />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="lg:order-none">
          <Toc items={projectSectionToc} />
        </aside>
        <div className="max-w-reading">
          {project.honestStatus ? (
            <div className="-mt-8">
              <Callout type="status">{project.honestStatus}</Callout>
            </div>
          ) : null}
          <ProjectSections sections={project.sections} />
        </div>
      </div>
    </article>
  );
}
