import type { z } from "zod";
import type { SkillGroup } from "@/lib/schema";

// docs/PORTFOLIO_PLAN.md §5. Only skills backed by a project; `proof` lists
// the project slugs that back each one (checked at build in lib/content.ts).

export const skills: z.input<typeof SkillGroup>[] = [
  {
    group: "Backend",
    skills: [
      { name: "C#", proof: ["opus-internal-platform", "jet", "clothingpos"] },
      { name: ".NET 8 / .NET Core", proof: ["clothingpos", "opus-internal-platform"] },
      { name: "ASP.NET MVC", proof: ["opus-internal-platform"] },
      { name: "WCF", proof: ["opus-internal-platform"] },
      { name: "VB.NET", proof: ["pnb-financial-reporting"] },
      { name: "VB6", proof: ["pnb-financial-reporting"] },
      { name: "VBA", proof: ["pldt-reporting-automation"] },
      { name: "Entity Framework / EF Core", proof: ["clothingpos"] },
      { name: "LINQ", proof: ["clothingpos"] },
      { name: "Node.js 24", proof: ["ark-tracking"] },
      { name: "Fastify 5", proof: ["ark-tracking"] },
      { name: "Drizzle ORM", proof: ["ark-tracking"] },
    ],
  },
  {
    group: "Databases",
    skills: [
      {
        name: "SQL Server (T-SQL)",
        proof: ["opus-internal-platform", "jet", "pnb-financial-reporting"],
      },
      { name: "PostgreSQL (RLS, roles, SECURITY DEFINER, migrations)", proof: ["ark-tracking"] },
      { name: "Supabase", proof: ["vahub", "stsn-connect", "stsn-website"] },
      { name: "Oracle", proof: ["pldt-reporting-automation"] },
      { name: "MySQL", proof: ["opus-internal-platform"] },
      { name: "SQLite", proof: ["clothingpos", "ark-tracking"] },
    ],
  },
  {
    group: "Frontend",
    skills: [
      { name: "React 19", proof: ["ark-tracking", "vahub", "stsn-connect"] },
      { name: "TypeScript", proof: ["ark-tracking", "vahub", "stsn-connect"] },
      { name: "Vite", proof: ["vahub", "ark-tracking"] },
      { name: "TanStack Query / Router / Start", proof: ["ark-tracking", "stsn-website"] },
      { name: "Tailwind CSS v4", proof: ["ark-tracking"] },
      { name: "shadcn/ui + Radix", proof: ["ark-tracking", "stsn-website"] },
      { name: "WPF / MVVM", proof: ["clothingpos", "opus-internal-platform"] },
    ],
  },
  {
    group: "Mobile",
    skills: [
      {
        name: "Expo / React Native (background location, offline SQLite queue)",
        proof: ["ark-tracking"],
      },
      { name: "Capacitor (Android)", proof: ["vahub"] },
    ],
  },
  {
    group: "API Development",
    skills: [
      { name: "REST design", proof: ["ark-tracking", "opus-internal-platform"] },
      {
        name: "Zod contracts shared by client and server",
        proof: ["ark-tracking", "stsn-website"],
      },
      { name: "Idempotent ingestion", proof: ["ark-tracking"] },
      { name: "Webhooks", proof: ["ark-tracking"] },
      { name: "Microservices", proof: ["opus-internal-platform"] },
      { name: "Supabase Edge Functions", proof: ["vahub"] },
    ],
  },
  {
    group: "AI Integration",
    skills: [
      {
        name: "Claude API for structured extraction and per-criterion assessment",
        proof: ["vahub"],
      },
      { name: "Deterministic scoring", proof: ["vahub"] },
      { name: "Rules-engine fallback", proof: ["vahub"] },
    ],
  },
  {
    group: "Automation",
    skills: [
      { name: "Oracle/VBA report automation", proof: ["pldt-reporting-automation"] },
      { name: "Task Scheduler jobs", proof: ["pldt-reporting-automation"] },
      { name: "Scheduled retention sweeps", proof: ["vahub"] },
      { name: "Backup/restore scripts", proof: ["ark-tracking"] },
      { name: "Release-gating scripts", proof: ["vahub"] },
    ],
  },
  {
    group: "Testing & Quality",
    skills: [
      { name: "xUnit-style unit + integration tests", proof: ["clothingpos"] },
      { name: "Vitest", proof: ["ark-tracking"] },
      { name: "Playwright (E2E, CSP)", proof: ["vahub", "stsn-connect"] },
      { name: "DB tests", proof: ["stsn-connect", "ark-tracking"] },
      { name: "Unit testing", proof: ["opus-internal-platform", "clothingpos"] },
      { name: "TDD", proof: ["opus-internal-platform", "ark-tracking"] },
      { name: "Code review", proof: ["opus-internal-platform"] },
    ],
  },
  {
    group: "Security",
    skills: [
      { name: "Secure coding and security assessments", proof: ["opus-internal-platform"] },
      { name: "Multi-tenant RLS", proof: ["ark-tracking"] },
      { name: "RBAC matrices", proof: ["ark-tracking"] },
      { name: "BCrypt", proof: ["clothingpos"] },
      // TODO: confirm which project backs TOTP (plan §5 lists it without a project).
      { name: "TOTP", proof: ["ark-tracking"] },
      { name: "Upload sanitization", proof: ["ark-tracking"] },
      { name: "CSP", proof: ["vahub"] },
      { name: "Threat modelling", proof: ["ark-tracking"] },
      { name: "Data retention", proof: ["vahub"] },
    ],
  },
  {
    group: "AI-Assisted Development",
    skills: [
      { name: "Claude (Anthropic)", proof: ["opus-internal-platform", "vahub"] },
      { name: "GitHub Copilot", proof: ["opus-internal-platform"] },
    ],
  },
  {
    group: "Leadership",
    skills: [
      { name: "Mentoring", proof: ["opus-internal-platform"] },
      { name: "Technical ownership", proof: ["opus-internal-platform", "jet"] },
      { name: "Cross-functional collaboration", proof: ["opus-internal-platform"] },
      {
        name: "Requirements gathering",
        proof: ["pnb-financial-reporting", "pldt-reporting-automation"],
      },
      { name: "Stakeholder management", proof: ["pnb-financial-reporting"] },
    ],
  },
  {
    group: "DevOps & Tools",
    skills: [
      { name: "Git / GitHub", proof: ["vahub"] },
      { name: "TFS", proof: ["opus-internal-platform"] },
      { name: "Docker Compose", proof: ["ark-tracking"] },
      { name: "Vercel", proof: ["vahub"] },
      { name: "Azure", proof: ["opus-internal-platform"] },
      { name: "ShareFile", proof: ["opus-internal-platform"] },
    ],
  },
  {
    // ⚠ Plan §5/§16: grounded in project work, not VA work history. Confirm before publishing.
    group: "Working remotely",
    note: "Grounded in how the projects above were run, not in a separate VA job history.",
    skills: [
      {
        name: "Written-first communication (ADRs, runbooks, plain-language user guides, staff manuals)",
        proof: ["ark-tracking", "vahub"],
      },
      {
        name: "Requirements gathering with non-technical users",
        proof: ["opus-internal-platform", "stsn-connect"],
      },
      { name: "Release notes", proof: ["vahub"] },
      { name: "Async handoffs", proof: ["opus-internal-platform"] },
    ],
  },
];
