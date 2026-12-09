import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { CopyEmail } from "@/components/shared/copy-email";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Email, LinkedIn and GitHub for Oscar Santos, senior .NET and full-stack developer.",
  path: "/contact",
});

export default function ContactPage() {
  const others = [
    {
      term: "LinkedIn",
      href: site.links.linkedin,
      label: site.links.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
      rel: "me noopener",
      external: true,
    },
    {
      term: "GitHub",
      href: site.links.github,
      label: site.links.github.replace(/^https:\/\//, ""),
      rel: "me noopener",
      external: true,
    },
    { term: "CV", href: site.cvPath, label: "Download CV (PDF)", external: false },
  ];

  return (
    <>
      <PageHeader size="title" title="Get in touch" lead={<p>{site.availability}</p>} />

      <div className="shell mt-14 md:mt-20">
        <div className="grid-page gap-y-12 border-t border-fg pt-8 md:pt-12">
          <div className="lg:col-span-12">
            <p className="text-meta text-muted">Email</p>
            <p className="mt-3 font-serif text-[clamp(1.625rem,0.9rem+3.6vw,4rem)] leading-[1.05] tracking-[-0.02em] [overflow-wrap:anywhere]">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-fg/25 decoration-1 underline-offset-[0.14em] transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {site.email}
              </a>
            </p>
            <div className="mt-5">
              <CopyEmail email={site.email} />
            </div>
          </div>

          <dl className="border-t border-border lg:col-span-8">
            {others.map((o) => (
              <div
                key={o.term}
                className="grid gap-x-8 gap-y-1 border-b border-border py-4 sm:grid-cols-[8rem_minmax(0,1fr)]"
              >
                <dt className="text-muted">{o.term}</dt>
                <dd className="min-w-0 [overflow-wrap:anywhere]">
                  <a className="inline-flex items-center gap-0.5 link" href={o.href} rel={o.rel}>
                    {o.label}
                    {o.external ? (
                      <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                    ) : null}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
