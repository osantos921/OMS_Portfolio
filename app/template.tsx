import type { ReactNode } from "react";

// Re-mounts on navigation, so the 150 ms opacity transition replays per page
// (plan §12 motion rules). CSS only; disabled under prefers-reduced-motion.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="motion-safe:animate-page-in">{children}</div>;
}
