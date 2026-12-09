import type { MDXContent } from "mdx/types";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Toc } from "@/components/case-study/toc";
import { PageHeader } from "@/components/shared/page-header";
import { getCaseStudies, getCaseStudy, getCaseStudyToc, getProject } from "@/lib/content";
import { articleJsonLd, buildMetadata, jsonLdString } from "@/lib/seo";
import { formatDate } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return buildMetadata({
    title: c.title,
    description: c.description,
    path: `/case-studies/${c.slug}`,
    type: "article",
    publishedTime: c.published,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  // Dynamic import by slug; @next/mdx compiles every file in the folder at build.
  const { default: Body } = (await import(`@/content/case-studies/${slug}.mdx`)) as {
    default: MDXContent;
  };
  const toc = getCaseStudyToc(slug);
  const project = getProject(study.project);
  const published = formatDate(study.published);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd(study)) }}
      />
      <PageHeader
        size="title"
        above={
          <nav aria-label="Breadcrumb">
            <Link href="/case-studies" className="link-muted">
              Case studies
            </Link>
            {project ? (
              <>
                <span aria-hidden="true"> / </span>
                <Link href={`/work/${project.slug}`} className="link-muted">
                  {project.title}
                </Link>
              </>
            ) : null}
          </nav>
        }
        title={study.title}
        lead={
          <>
            <p className="font-serif text-[1.15em] leading-snug text-fg">{study.description}</p>
            <p className="mt-6 text-meta">
              <time dateTime={study.published}>{published}</time>
              <span aria-hidden="true"> · </span>
              {study.readingMinutes} min read
            </p>
          </>
        }
      />

      <div className="shell mt-14 md:mt-20">
        <div className="grid-page gap-y-12 border-t border-fg pt-10 md:pt-14">
          <aside className="lg:col-span-3">
            <Toc items={toc} />
          </aside>
          <div className="max-w-reading lg:col-span-8 lg:col-start-5">
            <Body />
            {project ? (
              <p className="mt-16 border-t border-border pt-6 text-[0.9375rem]">
                <span className="text-muted">Project page: </span>
                <Link className="link" href={`/work/${project.slug}`}>
                  {project.title}
                </Link>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
