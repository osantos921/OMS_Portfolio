import type { MDXContent } from "mdx/types";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Toc } from "@/components/case-study/toc";
import { getCaseStudies, getCaseStudy, getCaseStudyToc, getProject } from "@/lib/content";
import { articleJsonLd, buildMetadata, jsonLdString } from "@/lib/seo";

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
  const published = new Date(`${study.published}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <article className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd(study)) }}
      />
      <header className="max-w-reading">
        <p className="font-mono text-meta text-muted">
          <Link href="/case-studies" className="hover:underline">
            Case studies
          </Link>{" "}
          · <time dateTime={study.published}>{published}</time> · {study.readingMinutes} min read
        </p>
        <h1 className="mt-4 text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
          {study.title}
        </h1>
        <p className="mt-6 text-lg text-muted">{study.description}</p>
      </header>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside>
          <Toc items={toc} />
        </aside>
        <div className="max-w-reading">
          <Body />
          {project ? (
            <p className="mt-12 border-t border-border pt-6 text-sm">
              <span className="text-muted">Project page: </span>
              <Link className="link" href={`/work/${project.slug}`}>
                {project.title}
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
