"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** next-themes (class strategy, no flash). */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
