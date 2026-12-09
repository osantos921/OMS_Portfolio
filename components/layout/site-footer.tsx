import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { site } from "@/content/site";

/** Email, LinkedIn, GitHub, "Built with Next.js", last-updated date (plan §11). */
export function SiteFooter() {
  const updated = new Date(`${site.lastUpdated}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-wide flex-col gap-6 px-4 py-10 text-sm sm:px-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>
          <li>
            <a className="link" href={site.links.linkedin} rel="me noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={site.links.github} rel="me noopener">
              GitHub
            </a>
          </li>
          <li>
            <Link className="link" href="/skills">
              Skills
            </Link>
          </li>
          <li>
            <a className="link" href={site.cvPath}>
              Download CV (PDF)
            </a>
          </li>
        </ul>
        <Separator />
        <div className="flex flex-col gap-1 text-muted sm:flex-row sm:justify-between">
          <p>
            Built with Next.js,{" "}
            <a className="link" href={site.links.source}>
              source on GitHub
            </a>
            .
          </p>
          <p>
            Last updated <time dateTime={site.lastUpdated}>{updated}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}
