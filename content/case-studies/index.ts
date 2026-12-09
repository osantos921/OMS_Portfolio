import type { z } from "zod";
import type { CaseStudy } from "@/lib/schema";

// Registry of long-form case studies (docs/PORTFOLIO_PLAN.md §4). The body of
// each lives in ./<slug>.mdx; this file holds the metadata used by index
// pages, SEO and the sitemap.

export const caseStudies: z.input<typeof CaseStudy>[] = [
  {
    slug: "ark-tenant-isolation",
    title: "ARK Tracking: tenant isolation that survives my own bugs",
    description:
      "Postgres row-level security, session-only tenant scope and composite foreign keys for a multi-tenant Fastify API that holds live driver locations.",
    project: "ark-tracking",
    published: "2026-12-09",
    readingMinutes: 5,
  },
  {
    slug: "vahub-explainable-scoring",
    title: "VAHub: using AI without letting it decide",
    description:
      "Explainable AI resume scoring: the model judges one requirement at a time with evidence, and plain TypeScript computes the 0–100 score.",
    project: "vahub",
    published: "2026-12-09",
    readingMinutes: 4,
  },
  {
    slug: "stsn-identity-consolidation",
    title: "STSN Connect: migrating a live school's staff records without a freeze",
    description:
      "An expand-and-contract migration in seven gated phases to merge duplicate staff identity tables on a live Supabase database.",
    project: "stsn-connect",
    published: "2026-12-09",
    readingMinutes: 3,
  },
];
