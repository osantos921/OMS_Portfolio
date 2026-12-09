import Link from "next/link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { mobileNav, primaryNav } from "@/lib/nav";

/**
 * Wordmark left; muted nav links, a small dark Contact button, the theme
 * toggle and (below md) the menu sheet on the right. Thin bottom border.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <div className="mx-auto flex h-14 max-w-wide items-center gap-1 px-4 sm:px-6">
        <Link href="/" className="mr-auto rounded-sm font-semibold tracking-tight text-fg">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-control px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild size="sm" className="mx-1 md:ml-2">
          <Link href="/contact">Contact</Link>
        </Button>
        <ThemeToggle />
        <MobileNav items={mobileNav} cvPath={site.cvPath} />
      </div>
    </header>
  );
}
