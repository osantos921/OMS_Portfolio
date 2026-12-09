import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { StackList } from "@/components/project/stack-list";
import { StatusLabel } from "@/components/project/status-label";
import type { CaseStudy, Project } from "@/lib/schema";

/**
 * Project facts as a ruled definition list: year, status, key metric, stack,
 * then links (or the confidentiality note). Four columns at desktop, two at
 * tablet, one on phones.
 */
export function ProjectMeta({ project, caseStudy }: { project: Project; caseStudy?: CaseStudy }) {
  const links: { href: string; label: string; external: boolean }[] = [];
  if (!project.confidential) {
    if (project.links.live)
      links.push({ href: project.links.live, label: "Live site", external: true });
    if (project.links.repo)
      links.push({ href: project.links.repo, label: "Source code", external: true });
    if (caseStudy)
      links.push({
        href: `/case-studies/${caseStudy.slug}`,
        label: "Read the case study",
        external: false,
      });
  }

  return (
    <dl className="grid border-t border-fg sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
      <Item term="Year">
        <span className="font-mono text-[0.9375rem]">{project.year}</span>
      </Item>
      <Item term="Status">
        <StatusLabel status={project.status} srPrefix={false} />
      </Item>
      <Item term="Key metric">
        <span className="font-serif text-[1.5rem] leading-none">{project.metric.value}</span>{" "}
        <span className="text-muted">{project.metric.label}</span>
      </Item>
      <Item term="Stack">
        <StackList stack={project.stack} className="text-fg" />
      </Item>
      {links.length > 0 ? (
        <Item term="Links" wide>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {links.map((l) => (
              <li key={l.href}>
                {l.external ? (
                  <a className="inline-flex items-center gap-0.5 link" href={l.href} rel="noopener">
                    {l.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link className="link" href={l.href}>
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </Item>
      ) : null}
      {project.confidential ? (
        <Item term="Note" wide>
          <span className="inline-flex items-start gap-2 text-muted">
            <Lock className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
            Internal employer work: details kept generic, no screenshots or source.
          </span>
        </Item>
      ) : null}
    </dl>
  );
}

function Item({
  term,
  wide = false,
  children,
}: {
  term: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={
        wide
          ? "border-b border-border py-4 sm:col-span-2 lg:col-span-4"
          : "border-b border-border py-4"
      }
    >
      <dt className="text-meta text-muted">{term}</dt>
      <dd className="mt-1.5 text-[0.9375rem]">{children}</dd>
    </div>
  );
}
