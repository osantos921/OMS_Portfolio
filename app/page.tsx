import { FileDown } from "lucide-react";
import Link from "next/link";
import { CurrentFocus } from "@/components/home/current-focus";
import { ProjectCard } from "@/components/project/project-card";
import { ProfilePhoto } from "@/components/shared/profile-photo";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { getFeaturedProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  description: site.description,
  path: "/",
});

// Plan §9 "What I can build" (client journey, §11).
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
      <section className="mx-auto max-w-wide px-4 pt-16 pb-12 sm:px-6 md:pt-24 md:pb-16">
        <div className="flex items-center gap-3">
          <ProfilePhoto size={44} priority />
          <p className="text-sm text-muted">
            {site.name} · {site.jobTitle} · Metro Manila
          </p>
        </div>
        <h1 className="mt-6 max-w-4xl text-display text-balance">
          I build the systems that hold a business&apos;s records together. Ledgers, deliveries,
          enrollments, hiring pipelines.
        </h1>
        <p className="mt-6 max-w-reading text-lg text-muted">{site.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild variant="accent" size="lg">
            <Link href="/work">View my work</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={site.cvPath}>
              <FileDown aria-hidden="true" />
              Download CV
            </a>
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="mx-auto max-w-wide px-4 py-10 sm:px-6 md:py-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-h2">
            Featured work
          </h2>
          <Link href="/work" className="text-sm link">
            All projects
          </Link>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-wide px-4 py-10 sm:px-6 md:py-12">
        <div className="max-w-reading">
          <CurrentFocus />
        </div>
      </div>

      <section
        aria-labelledby="build-heading"
        className="mx-auto max-w-wide px-4 py-10 sm:px-6 md:py-12"
      >
        <h2 id="build-heading" className="text-h2">
          What I can build for you
        </h2>
        <p className="mt-3 max-w-reading text-muted">
          11+ years building business systems that companies run on every day. I document what I
          build (user guides, runbooks, release notes) so your team isn&apos;t stuck when I&apos;m
          offline.
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {offers.map((o) => (
            <li
              key={o.title}
              className="rounded-card border border-border bg-bg p-6 dark:bg-surface"
            >
              <h3 className="text-h3">{o.title}</h3>
              <p className="mt-2 text-muted">{o.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href="/contact">Get in touch</Link>
          </Button>
          <a href={site.cvPath} className="text-sm link">
            Download CV (PDF)
          </a>
        </div>
      </section>
    </>
  );
}
