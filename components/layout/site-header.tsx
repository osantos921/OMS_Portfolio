import { ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { site } from "@/content/site";
import { mobileNav, primaryNav } from "@/lib/nav";

/**
 * Wordmark left; text nav, CV link and a quiet theme toggle right. Not sticky:
 * the page reads like a document, and the footer repeats the key links.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="shell flex h-16 items-center gap-x-4 md:h-20">
        <Link
          href="/"
          className="mr-auto font-serif text-[1.3125rem] leading-none tracking-[-0.01em] text-fg transition-colors duration-150 hover:text-accent"
        >
          {site.name}
        </Link>
        <MainNav items={primaryNav} alwaysVisible={["/contact"]} />
        <a
          href={site.cvPath}
          className="hidden items-center gap-0.5 py-2 text-[0.9375rem] text-muted transition-colors duration-150 hover:text-fg md:inline-flex"
        >
          CV<span className="sr-only"> (PDF)</span>
          <ArrowDownRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
        <div className="-mr-2 flex items-center">
          <ThemeToggle />
          <MobileNav items={mobileNav} cvPath={site.cvPath} />
        </div>
      </div>
    </header>
  );
}
