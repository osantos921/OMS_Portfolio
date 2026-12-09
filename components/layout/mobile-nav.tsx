"use client";

import { ArrowDownRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { isActive, type NavItem } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Below `md`: a full-height sheet with the nav set as a ruled serif list. */
export function MobileNav({ items, cvPath }: { items: NavItem[]; cvPath: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm gap-0 border-border shadow-none">
        <SheetHeader className="h-16 justify-center border-b border-border px-5">
          <SheetTitle className="font-sans text-sm font-normal text-muted">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-5">
          <ul>
            {items.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block py-3.5 font-serif text-[1.625rem] leading-tight transition-colors duration-150 hover:text-accent",
                      active ? "text-accent" : "text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6">
            <a
              href={cvPath}
              className="inline-flex items-center gap-1 text-base text-muted transition-colors duration-150 hover:text-fg"
            >
              Download CV (PDF)
              <ArrowDownRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </p>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
