"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

/**
 * Small, quiet icon button. Icons switch on the `.dark` class through CSS, so
 * the server render and the first client render match (no mounted-state
 * flicker).
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-4 dark:hidden" strokeWidth={1.75} aria-hidden="true" />
      <Moon className="hidden size-4 dark:block" strokeWidth={1.75} aria-hidden="true" />
    </Button>
  );
}
