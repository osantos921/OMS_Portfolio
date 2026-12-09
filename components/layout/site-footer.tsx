import Link from "next/link";
import { site } from "@/content/site";
import { formatDate } from "@/lib/text";

/** A large serif "Get in touch" line to the email, then small links and the last-updated date. */
export function SiteFooter() {
  const links = [
    { href: site.links.linkedin, label: "LinkedIn", rel: "me noopener" },
    { href: site.links.github, label: "GitHub", rel: "me noopener" },
    { href: site.cvPath, label: "CV (PDF)" },
    { href: site.links.source, label: "Source on GitHub", rel: "noopener" },
  ];

  return (
    <footer className="mt-28 border-t border-border md:mt-40">
      <div className="shell grid-page gap-y-10 pt-14 pb-10 md:pt-20">
        <div className="lg:col-span-8">
          <p className="font-serif text-title">
            <a
              href={`mailto:${site.email}`}
              className="group transition-colors duration-150 hover:text-accent"
            >
              Get in touch
              <span
                aria-hidden="true"
                className="ml-[0.25em] inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </p>
          <p className="mt-3 font-mono text-meta [overflow-wrap:anywhere] text-muted">
            {site.email}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-4 lg:self-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] lg:justify-end">
            {links.map((l) => (
              <li key={l.label}>
                <a className="link-quiet" href={l.href} rel={l.rel}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link className="link-quiet" href="/skills">
                Skills
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-1 border-t border-border pt-6 text-meta text-muted sm:flex-row sm:justify-between lg:col-span-12">
          <p>Built with Next.js.</p>
          <p>
            Last updated <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}
