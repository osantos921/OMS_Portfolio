import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader
        above={<p className="font-mono">404</p>}
        title="Page not found"
        lead={
          <p>
            That page doesn&apos;t exist, or it moved. The work and case studies are a click away.
          </p>
        }
      />
      <nav aria-label="Suggestions" className="shell mt-14 md:mt-20">
        <ul className="max-w-reading border-t border-fg">
          {[
            { href: "/", label: "Home" },
            { href: "/work", label: "Work" },
            { href: "/case-studies", label: "Case studies" },
          ].map((l) => (
            <li key={l.href} className="border-b border-border">
              <Link
                href={l.href}
                className="group flex items-baseline justify-between py-4 font-serif text-h3 transition-colors duration-150 hover:text-accent"
              >
                {l.label}
                <span aria-hidden="true" className="text-muted group-hover:text-accent">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
