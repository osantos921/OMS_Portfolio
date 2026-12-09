import { FileDown } from "lucide-react";
import Link from "next/link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/content/site";
import { mobileNav, primaryNav } from "@/lib/nav";

/** Name · Work · Case Studies · About · Experience · Contact · CV · theme (plan §11). */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-14 max-w-wide items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="mr-auto rounded-sm font-semibold tracking-tight text-fg">
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-fg transition-colors hover:bg-surface"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild size="sm" className="ml-1">
          <Link href="/contact">Contact</Link>
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button asChild variant="ghost" size="icon">
              <a href={site.cvPath} aria-label="Download CV (PDF)">
                <FileDown aria-hidden="true" />
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download CV (PDF)</TooltipContent>
        </Tooltip>
        <ThemeToggle />
        <MobileNav items={mobileNav} cvPath={site.cvPath} />
      </div>
    </header>
  );
}
