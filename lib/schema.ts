import { z } from "zod";
import { CATEGORY_VALUES } from "./categories";

// Data contract from docs/PORTFOLIO_PLAN.md §13. Content is parsed with these
// schemas at module load, so bad content fails `next build`.

export const Category = z.enum(CATEGORY_VALUES);
export type Category = z.infer<typeof Category>;

export const Status = z.enum(["shipped", "in-production", "pre-release", "paused"]);
export type Status = z.infer<typeof Status>;

export const Project = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  category: Category,
  status: Status,
  featured: z.boolean().default(false),
  year: z.string(), // "2026" or "2016–present"
  summary: z.string().max(140), // card line: the problem
  metric: z.object({ value: z.string(), label: z.string() }), // "19" / "ADRs"
  stack: z.array(z.string()).min(1),
  links: z.object({
    live: z.url().optional(),
    repo: z.url().optional(),
    caseStudy: z.string().optional(),
  }),
  sections: z.object({
    background: z.string(),
    problem: z.string(),
    solution: z.string(),
    architecture: z.string(),
    challenges: z.array(z.string()),
    lessons: z.array(z.string()),
    next: z.array(z.string()),
  }),
  confidential: z.boolean().default(false), // hides screenshots/repo links (Opus work)
  // Addition to the §13 contract: the "Honest status" callout (§12 CaseStudyLayout)
  // for unfinished work. Rendered on the project page when present.
  honestStatus: z.string().optional(),
  // Screenshots of the running app (local demo, fake or sample data only).
  screenshots: z
    .array(
      z.object({
        src: z.string().startsWith("/images/work/"),
        alt: z.string().min(20),
        caption: z.string(),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      }),
    )
    .default([]),
});
export type Project = z.infer<typeof Project>;
/** What authors write in content/projects.ts (defaults still optional). */
export type ProjectInput = z.input<typeof Project>;

export const CaseStudy = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  description: z.string().max(200),
  project: z.string(), // Project slug this case study is about
  published: z.iso.date(),
  readingMinutes: z.number().int().positive(),
});
export type CaseStudy = z.infer<typeof CaseStudy>;

export const ExperienceEntry = z.object({
  role: z.string(),
  org: z.string(),
  via: z.string().optional(),
  period: z.string(),
  startYear: z.string(),
  bullets: z.array(z.string()),
  projects: z.array(z.string()).default([]), // related Project slugs
  note: z.string().optional(),
});
export type ExperienceEntry = z.infer<typeof ExperienceEntry>;

export const SkillGroup = z.object({
  group: z.string(),
  note: z.string().optional(),
  skills: z.array(
    z.object({
      name: z.string(),
      proof: z.array(z.string()).min(1), // Project slugs that back this skill
    }),
  ),
});
export type SkillGroup = z.infer<typeof SkillGroup>;
