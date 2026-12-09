import { FileDown } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Timeline } from "@/components/shared/timeline";
import { Button } from "@/components/ui/button";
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
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <PageHeader eyebrow="Experience" title="11+ years of systems people run on">
        <p>Hedge-fund administration, banking and telecom, plus independent products since 2025.</p>
      </PageHeader>
      <div className="mt-8">
        <Button asChild variant="outline">
          <a href={site.cvPath}>
            <FileDown aria-hidden="true" />
            Download CV (PDF)
          </a>
        </Button>
      </div>
      <div className="mt-12 max-w-reading">
        <Timeline entries={getExperience()} projectTitles={titles} />
      </div>
      <section aria-labelledby="education-heading" className="mt-16 max-w-reading">
        <h2 id="education-heading" className="text-h2">
          Education
        </h2>
        <p className="mt-4">
          {education.degree}, {education.school}
          <span className="ml-2 font-mono text-meta text-muted">{education.period}</span>
        </p>
      </section>
    </div>
  );
}
