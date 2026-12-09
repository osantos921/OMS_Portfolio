"use client";

import { LazyMotion, m } from "motion/react";

export type DecisionRow = { id: string; decision: string; status: string };

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Hero "decision log" (plan §3.1, §12). Rows fade in once with a 60 ms
 * stagger. Under prefers-reduced-motion, globals.css forces [data-reveal]
 * rows visible and disables transitions, so nothing moves. The animation
 * engine is lazy-loaded to keep it out of the initial bundle. The table
 * scrolls horizontally inside its own focusable container on small screens,
 * so the page itself never scrolls sideways.
 */
export function DecisionLog({ rows }: { rows: DecisionRow[] }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <div
        role="region"
        aria-label="Decision log"
        tabIndex={0}
        className="overflow-x-auto rounded-card border border-border bg-surface"
      >
        <table className="w-full min-w-[40rem] border-collapse font-mono text-meta">
          <caption className="sr-only">
            Three architecture decisions behind the projects on this site
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Record</th>
              <th scope="col">Decision</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <m.tr
                key={row.id}
                data-reveal=""
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 + i * 0.06, ease: "easeOut" }}
                className="border-b border-border last:border-b-0"
              >
                <th
                  scope="row"
                  className="px-4 py-3 text-left font-medium whitespace-nowrap text-muted"
                >
                  {row.id}
                </th>
                <td className="px-4 py-3 text-fg">{row.decision}</td>
                <td className="px-4 py-3 text-right whitespace-nowrap text-fg">
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
                    {row.status}
                  </span>
                </td>
              </m.tr>
            ))}
          </tbody>
        </table>
      </div>
    </LazyMotion>
  );
}
