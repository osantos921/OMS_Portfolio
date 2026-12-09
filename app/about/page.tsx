import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ProfilePhoto } from "@/components/shared/profile-photo";
import { Section } from "@/components/shared/section";
import { Timeline } from "@/components/shared/timeline";
import { getExperience, getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "From automating PLDT reports in 2015 to owning 30 internal systems at Opus Fund Services: how a senior .NET developer in the Philippines works.",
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
    <>
      <PageHeader
        title="Software where the numbers have to be right"
        aside={<ProfilePhoto size={176} priority className="block lg:ml-auto" />}
      />

      <div className="shell mt-14 md:mt-20">
        <div className="grid-page">
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="flex max-w-reading flex-col gap-5 text-[1.125rem] leading-[1.65]">
              <p>
                My first assignment was at PLDT in 2015, as a project business analyst. I built
                reports and dashboards on Oracle, gathered requirements and ran gap and impact
                analyses, and automated Aftersales reporting with Oracle scripts, VBA and Task
                Scheduler. It taught me that the most useful software often removes a recurring
                chore.
              </p>
              <p>
                At Philippine National Bank I built the Financial Report Packages in VB6 and
                PostgreSQL, and data-entry and upload tools in VB.NET with SQL Server and FTP, under
                banking security and compliance rules.
              </p>
              <p>
                I joined Opus in 2016 and have been there since, now as Senior Software Engineer II.
                I&apos;ve delivered 35+ internal applications and APIs for fund and portfolio
                accounting, treasury, investor relations and compliance, and I&apos;m the sole
                developer and owner of 30 of them, from requirements and design through deployment
                and production support. One of them,{" "}
                <Link className="link" href="/work/jet">
                  JET
                </Link>
                , a journal entry tool, was featured in Hedgeweek in 2018 as part of the firm&apos;s
                push toward straight-through processing.
              </p>
              <p>
                Owning that many systems changed how I work. I write down <em>why</em> before{" "}
                <em>how</em>.{" "}
                <Link className="link" href="/work/ark-tracking">
                  ARK Tracking
                </Link>{" "}
                has 19 architecture decision records.{" "}
                <Link className="link" href="/work/vahub">
                  VAHub
                </Link>{" "}
                refuses to deploy without a release note. I test the paths that lose money or data
                first.
              </p>
              <p>
                Outside work I build for small Philippine businesses: a school ERP, a GPS logistics
                platform, a resume screener, a clothing-store POS. I use AI assistants daily
                (Claude, Copilot). I decide what the system should do. They help me get there
                faster.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Section
        id="timeline"
        title="2015 → now"
        action={
          <Link className="link" href="/experience">
            Full experience and CV
          </Link>
        }
      >
        <Timeline entries={timeline} projectTitles={titles} compact />
      </Section>

      <Section id="how" title="How I work">
        <ol className="border-t border-border">
          {howIWork.map((item, i) => (
            <li key={item} className="flex gap-6 border-b border-border py-4">
              <span
                aria-hidden="true"
                className="w-6 shrink-0 pt-0.5 font-mono text-meta text-muted"
              >
                {i + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
