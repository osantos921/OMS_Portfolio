import { readFileSync } from "node:fs";
import path from "node:path";
import { caseStudies } from "@/content/case-studies";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { CaseStudy, Category, ExperienceEntry, Project, SkillGroup } from "./schema";
import { slugify } from "./text";

// Everything is parsed once at module load. Invalid content throws here, which
// fails `next build` (plan §13: "build fails on bad content").

const allProjects = Project.array().parse(projects);
const allCaseStudies = CaseStudy.array().parse(caseStudies);
const allExperience = ExperienceEntry.array().parse(experience);
const allSkills = SkillGroup.array().parse(skills);

// Cross-reference checks: slugs must be unique and every reference must resolve.
const projectSlugs = new Set(allProjects.map((p) => p.slug));
const caseStudySlugs = new Set(allCaseStudies.map((c) => c.slug));
function assertRefs() {
  const errors: string[] = [];
  if (projectSlugs.size !== allProjects.length) errors.push("Duplicate project slug");
  if (caseStudySlugs.size !== allCaseStudies.length) errors.push("Duplicate case-study slug");
  for (const p of allProjects) {
    if (p.links.caseStudy && !caseStudySlugs.has(p.links.caseStudy))
      errors.push(`${p.slug}: unknown caseStudy "${p.links.caseStudy}"`);
    if (p.confidential && (p.links.repo || p.links.live))
      errors.push(`${p.slug}: confidential projects cannot have repo/live links`);
    if (p.confidential && p.screenshots.length > 0)
      errors.push(`${p.slug}: confidential projects cannot have screenshots`);
  }
  for (const c of allCaseStudies)
    if (!projectSlugs.has(c.project))
      errors.push(`case study ${c.slug}: unknown project "${c.project}"`);
  for (const g of allSkills)
    for (const s of g.skills)
      for (const slug of s.proof)
        if (!projectSlugs.has(slug)) errors.push(`skill "${s.name}": unknown project "${slug}"`);
  for (const e of allExperience)
    for (const slug of e.projects)
      if (!projectSlugs.has(slug)) errors.push(`experience "${e.org}": unknown project "${slug}"`);
  if (errors.length) throw new Error(`Invalid content:\n- ${errors.join("\n- ")}`);
}
assertRefs();

export const categories: { value: Category; label: string }[] = [
  { value: "saas", label: "SaaS & Platforms" },
  { value: "client", label: "Client Systems" },
  { value: "desktop-finance", label: "Desktop & Finance" },
  { value: "early-career", label: "Early Career" },
];
export const categoryLabel = (c: Category) => categories.find((x) => x.value === c)?.label ?? c;

export const getProjects = (category?: Project["category"]) =>
  category ? allProjects.filter((p) => p.category === category) : allProjects;
export const getProject = (slug: string) => allProjects.find((p) => p.slug === slug);
export const getFeaturedProjects = () => allProjects.filter((p) => p.featured);

export const getCaseStudies = () => allCaseStudies;
export const getCaseStudy = (slug: string) => allCaseStudies.find((c) => c.slug === slug);

export const getExperience = () => allExperience;
export const getSkills = () => allSkills;

export type TocItem = { id: string; label: string };

/**
 * Builds the table of contents from the `## ` headings of a case-study MDX
 * file at build time. Ids match the ones mdx-components.tsx gives each h2.
 */
export function getCaseStudyToc(slug: string): TocItem[] {
  const file = path.join(process.cwd(), "content", "case-studies", `${slug}.mdx`);
  return readFileSync(file, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("## "))
    .map((line) => {
      const label = line.slice(3).trim();
      return { id: slugify(label), label };
    });
}
