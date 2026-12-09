import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ProfilePhoto } from "@/components/shared/profile-photo";
import { Timeline } from "@/components/shared/timeline";
import { getExperience, getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "From automating PLDT reports in 2015 to owning 30 internal systems at a hedge-fund administrator: how a senior .NET developer in the Philippines works.",
  path: "/about",
});

const howIWork = [
  "I write down why before how. ARK Tracking has 19 architecture decision records.",
  "I test the paths that lose money or data first.",
  "I ship with release notes. VAHub refuses to deploy without one.",
  "I use AI assistants daily (Claude, Copilot). I decide what the system should do. They help me get there faster.",
];

export default function AboutPage() {
  const titles = Object.fromEntries(getProjects().map((p) => [p.slug, p.title]));
  // Oldest first for the 2015 → now story.
  const timeline = [...getExperience()].reverse();

  return (
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader eyebrow="About" title="Software where the numbers have to be right" />
        <ProfilePhoto size={160} priority />
      </div>

      <div className="mt-12 flex max-w-reading flex-col gap-5">
        <p>
          My first assignment was at PLDT in 2015, as a project business analyst. I built reports
          and dashboards on Oracle, gathered requirements and ran gap and impact analyses, and
          automated Aftersales reporting with Oracle scripts, VBA and Task Scheduler. It taught me
          that the most useful software often removes a recurring chore.
        </p>
        <p>
          At Philippine National Bank I built the Financial Report Packages in VB6 and PostgreSQL,
          and data-entry and upload tools in VB.NET with SQL Server and FTP, under banking security
          and compliance rules.
        </p>
        <p>
          I joined Opus in 2016 and have been there since, now as Senior Software Engineer II.
          I&apos;ve delivered 35+ internal applications and APIs for fund and portfolio accounting,
          treasury, investor relations and compliance, and I&apos;m the sole developer and owner of
          30 of them, from requirements and design through deployment and production support. One of
          them,{" "}
          <Link className="link" href="/work/jet">
            JET
          </Link>
          , a journal entry tool, was featured in Hedgeweek in 2018 as part of the firm&apos;s push
          toward straight-through processing.
        </p>
        <p>
          Owning that many systems changed how I work. I write down <em>why</em> before <em>how</em>
          .{" "}
          <Link className="link" href="/work/ark-tracking">
            ARK Tracking
          </Link>{" "}
          has 19 architecture decision records.{" "}
          <Link className="link" href="/work/vahub">
            VAHub
          </Link>{" "}
          refuses to deploy without a release note. I test the paths that lose money or data first.
        </p>
        <p>
          Outside work I build for small Philippine businesses: a school ERP, a GPS logistics
          platform, a resume screener, a clothing-store POS. I use AI assistants daily (Claude,
          Copilot). I decide what the system should do. They help me get there faster.
        </p>
      </div>

      <section aria-labelledby="timeline-heading" className="mt-24 max-w-reading">
        <h2 id="timeline-heading" className="text-h2">
          2015 → now
        </h2>
        <div className="mt-8">
          <Timeline entries={timeline} projectTitles={titles} compact />
        </div>
        <p className="mt-8">
          <Link className="link" href="/experience">
            Full experience and CV
          </Link>
        </p>
      </section>

      <section aria-labelledby="how-heading" className="mt-24 max-w-reading">
        <h2 id="how-heading" className="text-h2">
          How I work
        </h2>
        <ul className="mt-6 flex flex-col gap-3">
          {howIWork.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="font-mono text-muted">
                →
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
