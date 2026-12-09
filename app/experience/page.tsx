import { ArrowDownRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Timeline } from "@/components/shared/timeline";
import { site } from "@/content/site";
import { education } from "@/content/experience";
import { getExperience, getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Experience",
  description:
    "11+ years as a senior .NET developer in the Philippines: Opus (fund administration), Philippine National Bank and PLDT, plus independent SaaS work.",
  path: "/experience",
});

export default function ExperiencePage() {
  const titles = Object.fromEntries(getProjects().map((p) => [p.slug, p.title]));
  return (
    <>
      <PageHeader
        size="title"
        title="11+ years of systems people run on"
        lead={
          <>
            <p>Opus Fund Services, banking and telecom, plus independent products since 2025.</p>
            <p className="mt-5 text-body">
              <a href={site.cvPath} className="inline-flex items-center gap-0.5">
                Download CV (PDF)
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
            </p>
          </>
        }
      />
      <div className="shell mt-14 md:mt-20">
        <Timeline entries={getExperience()} projectTitles={titles} headingLevel="h2" />
      </div>
      <Section id="education" title="Education">
        <p className="font-serif text-h3">{education.degree}</p>
        <p className="mt-1 text-muted">
          {education.school}
          <span aria-hidden="true"> · </span>
          <span className="font-mono text-meta">{education.period}</span>
        </p>
      </Section>
    </>
  );
}
