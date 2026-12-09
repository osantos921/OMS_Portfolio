"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, type NavItem } from "@/lib/nav";
import { cn } from "@/lib/utils";

/**
 * Plain text links. The active page is ink with a ledger-green underline and
 * `aria-current="page"`; the rest are muted until hover. Below `md`, only the
 * items flagged `alwaysVisible` stay in the bar (the rest live in the sheet).
 * Client-only because the active state needs the pathname.
 */
export function MainNav({
  items,
  alwaysVisible = [],
}: {
  items: NavItem[];
  alwaysVisible?: string[];
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-x-5 lg:gap-x-7">
        {items.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li
              key={item.href}
              className={cn(!alwaysVisible.includes(item.href) && "hidden md:block")}
            >
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "py-2 text-[0.9375rem] underline-offset-[0.4em] transition-colors duration-150 hover:text-fg",
                  active
                    ? "text-fg underline decoration-accent decoration-[1.5px]"
                    : "text-muted hover:underline hover:decoration-fg/30",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
