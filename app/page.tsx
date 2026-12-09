import Link from "next/link";
import { CurrentFocus } from "@/components/home/current-focus";
import { HeroFacts } from "@/components/home/hero-facts";
import { FeaturedRow } from "@/components/project/featured-row";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { site } from "@/content/site";
import { getFeaturedProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  description: site.description,
  path: "/",
});

// "What I can build" (client journey).
const offers = [
  {
    title: "Internal tools & dashboards",
    body: "C#/.NET or React/TypeScript tools that replace spreadsheets and manual steps.",
  },
  {
    title: "Multi-user web apps",
    body: "Logins, roles and audit logs on Supabase or PostgreSQL.",
  },
  { title: "API integrations", body: "REST, webhooks, ClickUp, AI/Claude." },
  { title: "Desktop apps", body: "WPF for shops and offices: POS, inventory." },
];

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      <PageHeader
        title={
          <>
            I build the systems that hold a business&apos;s records together.{" "}
            <span className="text-muted">Ledgers, deliveries, enrollments, hiring pipelines.</span>
          </>
        }
        lead={<p>{site.description}</p>}
        aside={<HeroFacts />}
      />

      <Section
        id="featured"
        title="Selected work"
        wide
        action={
          <Link href="/work" className="link">
            All projects
          </Link>
        }
      >
        <ol className="border-t border-border">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <FeaturedRow project={p} index={i} priority={i === 0} />
            </li>
          ))}
        </ol>
      </Section>

      <CurrentFocus />

      <Section id="build" title="What I can build for you">
        <p className="max-w-reading text-lead text-muted">
          11+ years building business systems that companies run on every day. I document what I
          build (user guides, runbooks, release notes) so your team isn&apos;t stuck when I&apos;m
          offline.
        </p>
        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
          {offers.map((o) => (
            <li key={o.title} className="border-t border-border py-5">
              <h3 className="font-serif text-h3">{o.title}</h3>
              <p className="mt-2 text-muted">{o.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <a href={site.cvPath} className="link">
            Download CV (PDF)
          </a>
        </p>
      </Section>
    </>
  );
}
