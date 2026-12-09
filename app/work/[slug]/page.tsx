import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/case-study/callout";
import { Toc } from "@/components/case-study/toc";
import { ProjectMeta } from "@/components/project/project-meta";
import { ProjectScreenshots } from "@/components/project/project-screenshots";
import { ProjectSections, projectSectionToc } from "@/components/project/project-sections";
import { PageHeader } from "@/components/shared/page-header";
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
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(softwareApplicationJsonLd(project)) }}
      />
      <PageHeader
        above={
          <nav aria-label="Breadcrumb">
            <Link href="/work" className="link-muted">
              Work
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href={`/work?category=${project.category}`} className="link-muted">
              {categoryLabel(project.category)}
            </Link>
          </nav>
        }
        title={project.title}
        lead={<p className="font-serif text-[1.15em] leading-snug text-fg">{project.summary}</p>}
      />

      <div className="shell mt-12 md:mt-16">
        <ProjectMeta project={project} caseStudy={caseStudy} />
        <ProjectScreenshots shots={project.screenshots} className="mt-14 md:mt-20" />
      </div>

      <div className="shell mt-16 md:mt-24">
        <div className="grid-page gap-y-12">
          <aside className="lg:col-span-3">
            <Toc items={projectSectionToc} />
          </aside>
          <div className="max-w-reading lg:col-span-8 lg:col-start-5">
            {project.honestStatus ? (
              <div className="-mt-10 mb-14">
                <Callout type="status">{project.honestStatus}</Callout>
              </div>
            ) : null}
            <ProjectSections sections={project.sections} />
          </div>
        </div>
      </div>
    </article>
  );
}
