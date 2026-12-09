import type { z } from "zod";
import type { ExperienceEntry } from "@/lib/schema";

// Employment entries match the CV (Documents/CV/Oscar Musa Santos Jr - CV.pdf) word for word.
// Newest first.

export const experience: z.input<typeof ExperienceEntry>[] = [
  {
    role: "Independent Software Developer",
    org: "Independent",
    // ⚠ Not on the CV yet. Adjust dates and title before publishing.
    period: "2025 – Present",
    startYear: "2025",
    bullets: [
      "ARK Tracking: designed and built a multi-tenant GPS and logistics SaaS: Fastify/Postgres API with row-level-security tenant isolation, React web app with three role surfaces, Expo driver app with an offline-first idempotent location queue. Documented in 19 ADRs and covered by 133 test files.",
      "VAHub: shipped a resume-screening product (web + Android) that uses Claude for per-criterion assessment while keeping scoring deterministic in code. Live on Vercel.",
      "STSN Connect: extended a 26-module school ERP on Supabase. Led a zero-downtime merge of duplicate staff identity tables behind automated UAT gates.",
      "ClothingPOS: built a WPF/.NET 8 point-of-sale system with clean architecture, transactional stock movement and audited voids.",
    ],
    projects: ["ark-tracking", "vahub", "stsn-connect", "clothingpos"],
  },
  {
    role: "Senior Software Engineer II · Hedge Fund Administration",
    org: "Opus MNL Inc.",
    period: "Sep 2016 – Present",
    startYear: "2016",
    bullets: [
      "Design and build scalable .NET applications for hedge fund administration, covering fund and portfolio accounting, investor relations, treasury and cyber security.",
      "Delivered 35+ internal applications and APIs; sole developer and owner of 30 of them, from requirements and design through deployment and production support.",
      "Mentor junior developers and conduct code reviews to raise code quality and keep team standards consistent.",
      "Write unit tests with automated testing frameworks to catch defects early; troubleshoot and resolve production issues quickly.",
      "Work with the cyber security team to apply security best practices, run security assessments and keep software secure.",
      "Use AI coding assistants (Claude, GitHub Copilot) in daily development work to speed up coding, debugging, unit testing and documentation.",
      "Improve team processes, tools and technologies, and tune applications for performance and stability.",
      "JET (Journal Entry Tool), designed and built as sole developer, was featured in Hedgeweek (Oct 2018) as part of Opus's move toward straight-through processing.",
    ],
    projects: ["opus-internal-platform", "jet"],
  },
  {
    role: "Consultant / Software Engineer · Banking",
    org: "Philippine National Bank",
    via: "Teligent",
    period: "Sep 2015 – Sep 2016",
    startYear: "2015",
    bullets: [
      "Built FRP (Financial Report Packages) in VB6 / PostgreSQL to produce the bank's financial reports.",
      "Developed FADS Data Entry, ALS Upload Data Entry, FADS Consolidator and FM Upload in VB.NET with MS SQL Server and FTP file transfers.",
      "Gathered requirements from business users, managed stakeholder expectations and kept a feedback loop for continuous improvement.",
      "Provided user support, monitored systems, fixed technical issues and maintained full documentation, following banking security and compliance rules.",
    ],
    projects: ["pnb-financial-reporting"],
  },
  {
    role: "Project Business Analyst · Telecom",
    org: "Philippine Long Distance Telephone Company – PLDT",
    via: "WeSupport Inc.",
    period: "Apr 2015 – Sep 2015",
    startYear: "2015",
    bullets: [
      "Built advanced reports and dashboards on Oracle, extracting and transforming data for business decisions.",
      "Gathered and prioritized requirements with stakeholders; ran gap and impact analyses to propose workable solutions.",
      "Developed Parameters (C# / Oracle) and Portal (C#), and automated Aftersales reporting with Oracle scripts, VBA and Task Scheduler.",
    ],
    projects: ["pldt-reporting-automation"],
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Colegio De Sta. Teresa De Avila",
  period: "2011 – 2015",
} as const;
