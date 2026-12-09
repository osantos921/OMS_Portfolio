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
  return (
    <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 md:py-24">
      <PageHeader eyebrow="Contact" title="Get in touch">
        <p>{site.availability}</p>
      </PageHeader>
      <dl className="mt-12 flex max-w-reading flex-col gap-8">
        <div>
          <dt className="font-mono text-meta text-muted">Email</dt>
          <dd className="mt-2 flex flex-col gap-3">
            <a className="text-lg break-all link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </dd>
        </div>
        <div>
          <dt className="font-mono text-meta text-muted">LinkedIn</dt>
          <dd className="mt-2">
            <a className="break-all link" href={site.links.linkedin} rel="me noopener">
              {site.links.linkedin.replace(/^https:\/\//, "")}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-meta text-muted">GitHub</dt>
          <dd className="mt-2">
            <a className="break-all link" href={site.links.github} rel="me noopener">
              {site.links.github.replace(/^https:\/\//, "")}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-mono text-meta text-muted">CV</dt>
          <dd className="mt-2">
            <a className="link" href={site.cvPath}>
              Download CV (PDF)
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
