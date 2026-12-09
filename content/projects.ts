import type { ProjectInput } from "@/lib/schema";

// All nine inventory projects from docs/PORTFOLIO_PLAN.md §1, ranked by
// portfolio value. Copy comes from §2–§4 and §6. Order here is display order.
// Validated by lib/schema.ts at build time (lib/content.ts).
//
// ⚠ items to confirm before publishing (plan §0):
//   - STSN: paying client, employer side project, or volunteer build?
//   - Independent-work years ("2025–present") come from plan §6, which says to
//     adjust the dates.

export const projects: ProjectInput[] = [
  {
    slug: "ark-tracking",
    screenshots: [
      {
        src: "/images/work/ark-tracking/dashboard.webp",
        alt: "ARK Tracking organization dashboard showing monthly logistics counts, driver and vehicle status, revenue, and recent delivery alerts for the demo company Acme Haulage.",
        caption:
          "Organization dashboard: deliveries, drivers, vehicles, revenue and alerts in one view.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/work/ark-tracking/delivery.webp",
        alt: "ARK Tracking delivery detail page with tracking number, pickup and drop-off, a timestamped status timeline, driver and vehicle, and a travel expense estimate.",
        caption:
          "Delivery detail: status timeline from departure to completion, driver acceptance and the expense estimate.",
        width: 1600,
        height: 1000,
      },
    ],
    title: "ARK Tracking",
    category: "saas",
    status: "pre-release",
    featured: true,
    year: "2025–present",
    summary:
      "Small Philippine delivery companies track drivers through group chats and phone calls.",
    metric: { value: "19", label: "ADRs" },
    stack: ["Fastify 5", "Drizzle", "Postgres 18 RLS", "React 19", "Expo SDK 58"],
    links: { caseStudy: "ark-tenant-isolation" },
    honestStatus:
      "Pre-release. The full test suite runs, but background tracking has not yet been verified on real devices, and hosting, SMTP and payments are still open go-live decisions.",
    sections: {
      background:
        'Small Philippine delivery companies track drivers through group chats and phone calls. When a customer asks "Where\'s my package?", the dispatcher calls the driver. ARK Tracking is a multi-tenant GPS and logistics platform with three surfaces on one API: an organization app, a customer portal and a seller console.',
      problem:
        "Any product that fixes this holds live location data for many companies on one database. One missing `WHERE organization_id = ?` would leak one company's drivers to another. Location data for workers carries legal and ethical weight, and a single breach would end the product.",
      solution:
        "Assume the application code will eventually forget a filter, and make that harmless. The org scope comes only from the server session, never from a route parameter. Every route must declare `config.access` or the server refuses to boot. Postgres enforces tenancy again with `SET LOCAL ROLE ark_tenant`, `app.org_id` and RLS policies with `WITH CHECK`. The domain runs inquiries → quotations → bookings → deliveries with proof of delivery → driver expense liquidation, all modeled as state machines.",
      architecture:
        "An npm-workspaces monorepo. `apps/api` is Fastify 5 with the Zod 4 type provider and Drizzle on node-postgres. `apps/web` is React 19, Vite, TanStack Query and Tailwind 4 with Radix/shadcn-style components. `apps/mobile` is Expo, kept outside the workspaces on purpose. `packages/shared` holds the Zod schemas, roles, permissions and pure logic used by both sides. Composite foreign keys `(organization_id, x_id)` block cross-tenant links, and the platform role has no grant on driver rows at all. Ops: a Docker stack, backup/restore scripts plus a restore drill, a threat model, privacy workflows, runbooks and a load-test script.",
      challenges: [
        "Phones with bad signal. GPS fixes are written to an offline SQLite queue first, with client-generated point IDs so retries are idempotent. Backoff runs from 5 s to 15 min with jitter, and each HTTP status has an explicit outcome: 401 wipes the device, 403 keeps the queue.",
        "Never covert. Tracking starts only when the driver taps. There is no remote start and no silent resume after reboot.",
        "Zero budget (ADR-0015). MapLibre + OpenFreeMap, with pins dropped by admins instead of geocoding. Hand-placed pins also suit informal Philippine addresses. OSRM was rejected for its RAM cost.",
        "File uploads as an attack surface (ADR-0013). Files are stored in Postgres behind a `FileStore` interface. The type comes from magic bytes, images are re-encoded to strip EXIF/GPS and neutralize polyglots, and PDFs are deny-list scanned for active content, including inside Flate streams.",
      ],
      lessons: [
        "Writing ADRs while building, not after, made later phases faster: Phase 6 logistics reused decisions from Phase 1 with no debate.",
        "App-level filtering is one layer, and a code review is the only thing guarding it. RLS adds a second layer the code can't skip. The cost is real (harder migrations, connection-role juggling, slower local iteration), and for location data it's worth it.",
      ],
      next: [
        "Verify background tracking on real devices (not yet done).",
        "Make the go-live decisions: hosting, SMTP, payments.",
        "Upgrade to Drizzle 1.0.",
      ],
    },
  },
  {
    slug: "vahub",
    screenshots: [
      {
        src: "/images/work/vahub/assessment.webp",
        alt: "VAHub screening result for a sample candidate scoring 97, with each job requirement listed as met or partly met and the evidence found in the resume.",
        caption:
          "Screening result: each requirement is judged on its own with evidence, and the score is computed in code.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/work/vahub/dashboard.webp",
        alt: "VAHub dashboard with open jobs, candidate counts, and recent applications with their scores and status.",
        caption: "Dashboard: open jobs and recent applications with scores.",
        width: 1600,
        height: 1000,
      },
      {
        src: "/images/work/vahub/shortlist.webp",
        alt: "VAHub job page with a resume upload area and a ranked shortlist of sample candidates with shortlist, interview and schedule actions.",
        caption:
          "Job page: upload resumes, then review the ranked shortlist. The recruiter decides.",
        width: 1600,
        height: 1000,
      },
    ],
    title: "VAHub",
    category: "saas",
    status: "shipped",
    featured: true,
    year: "2025–present",
    summary:
      "HR teams skim hundreds of resumes, and opaque AI scores can't explain why candidate A beat candidate B.",
    metric: { value: "8", label: "edge functions" },
    stack: ["React 19", "Vite", "Supabase", "Edge Functions", "Claude API", "Capacitor"],
    links: {
      live: "https://ai-recruiter-ruby.vercel.app",
      caseStudy: "vahub-explainable-scoring",
    },
    sections: {
      background:
        "VAHub (formerly AI Recruiter) is a resume-screening product for HR teams, live on the web and as an Android build. It was renamed in release 2026.10.9.",
      problem:
        'HR teams screening hundreds of resumes end up skimming them, and that\'s where both bias and missed candidates come from. Tools that hand back an opaque "AI score" make it worse: nobody can explain why candidate A beat candidate B.',
      solution:
        "Split the job. Upload a resume (PDF, DOCX, TXT or a photo) or apply through a public careers page. The model parses it into a structured profile, then judges one requirement at a time, quoting evidence. Plain TypeScript computes the 0–100 score from those judgments and the job's weights. A recruiter shortlists, interviews or rejects. The AI never moves a candidate.",
      architecture:
        "React 19 + Vite on the front end, Supabase Postgres with RLS behind it, and 8 edge functions: `parse-resume`, `generate-questions`, `notify`, `retention-sweep`, `admin-users`, `applicant-account`, `forgot-password` and `app-info`. One codebase ships to web and Android through Capacitor. Excel and PDF export run through exceljs and jsPDF. A CSP-specific Playwright suite guards the security headers.",
      challenges: [
        "Cost for small clients. The rules engine runs free with no API key; adding `ANTHROPIC_API_KEY` switches to Claude for better parsing and OCR of photos and scans. Settings shows which engine is active.",
        "One codebase, two platforms. Capacitor wraps the same Vite build for Android, and an offline mode runs on browser storage when Supabase isn't configured, so the app can be demoed anywhere.",
        "Applicant data retention. A scheduled `retention-sweep` edge function deletes old applicant data on schedule. Nobody has to remember.",
        'Shipping discipline. The deploy script refuses to ship without a release note, and staff acknowledge each one in a "What\'s new" pop-up. That came from a real complaint: "What changed?"',
        "Renaming a live product (AI Recruiter → VAHub) without breaking storage keys, the Android app ID or calendar UIDs. Only display strings changed.",
      ],
      lessons: [
        'A score computed in code is reproducible: same judgments, same weights, same number. When a recruiter asks "why 72?", the app shows the criteria and evidence behind it.',
        "Security defaults belong in the product: first sign-in forces a password change (12+ characters), and production refuses default credentials.",
      ],
      next: ["Multi-company workspaces: an org table and `org_id` on every RLS policy."],
    },
  },
  {
    slug: "stsn-connect",
    title: "STSN Connect",
    category: "client",
    status: "in-production",
    featured: true,
    year: "2025–present",
    summary:
      "A live school ERP kept staff in two tables, so payroll, schedules and grades pointed at different records for one person.",
    metric: { value: "26", label: "modules" },
    stack: ["React 19", "Supabase", "Zustand", "Playwright"],
    links: { caseStudy: "stsn-identity-consolidation" },
    honestStatus:
      "Phase 6 UAT is currently failing on concrete identity mismatches, and Phase 7 is blocked by design. That is the gate working.",
    sections: {
      background:
        "STSN Connect is a school ERP in production use, with 26 modules, including registrar, enrollment, class sectioning, scheduling, grading, curriculum, LMS, library, clinic, guidance, consultation, HR, payroll, accounting, cashier, student finance, student and guardian portals, and reports.",
      problem:
        "The ERP had two person tables, `teachers` and `employees`. HR and academics drifted apart, and parts of the UI matched people by email. Payroll, schedules and grades pointed at different records for the same human being. The school was in session: no downtime, no big-bang migration.",
      solution:
        "Merge `teachers` into `employees` as the single staff master on the live database, through an expand-and-contract migration in seven gated phases: bridge → audit views → faculty extension table → dual-key schema → app cutover → automated UAT (Playwright + a validation script) → retirement. Retirement is gated behind UAT sign-off.",
      architecture:
        "React 19 with Zustand on Supabase, carried by 74 migrations plus pgTAP-style DB tests for finance posting. An auth bridge provisions Supabase Auth users from existing records. During the cutover, academic, attendance and consultation tables carry both foreign keys, the data loader prefers employee-backed identity, and writes go to both keys.",
      challenges: [
        "No freeze. The school stayed in session, so every phase had to be reversible and leave the app working.",
        "A student-finance cutover that shipped with an emergency-rollback runbook.",
        "A design-system rollout across all modules.",
      ],
      lessons: [
        'The audit views were the best investment. They turned "I think the data is clean" into a query that returns zero rows or doesn\'t.',
      ],
      next: [
        "Resolve the identity mismatches that fail Phase 6 UAT.",
        "Retire the legacy columns only after UAT passes.",
      ],
    },
  },
  {
    slug: "stsn-website",
    title: "STSN Website + Online Enrollment",
    category: "client",
    // ⚠ Plan §1 lists this as "Built". Confirm whether it is live and switch
    // to "shipped" if so.
    status: "pre-release",
    year: "2025–present",
    summary: "Paper enrollment forms were retyped into the school's ERP by hand.",
    metric: { value: "1", label: "schema, owned by the ERP" },
    stack: ["TanStack Start", "shadcn/ui", "react-hook-form", "Zod", "Supabase"],
    links: {},
    sections: {
      background:
        "The public marketing site for the school behind STSN Connect, with online enrollment wired into the ERP.",
      problem: "Paper enrollment forms were retyped into the ERP.",
      solution:
        "An online form wired to the ERP's database. Continuing students enter an LRN, and the site auto-fills their details from the ERP. Submissions land as `Pending` in the Registrar queue.",
      architecture:
        "TanStack Start (SSR) with shadcn/ui, react-hook-form and Zod, reading and writing the ERP's Supabase database. The guiding decision: the website adjusts to the ERP's data requirements, not the other way around.",
      challenges: [
        "One source of truth. The website conforms to the ERP schema, so the registrar never reconciles two models.",
        "Untrusted input. The ERP still computes `missing_fields` server-side instead of trusting what the form says.",
      ],
      lessons: [
        "Validate on both sides. The ERP still computes `missing_fields` because the client can't be trusted.",
      ],
      next: ["Nothing open is recorded for this project yet."],
    },
  },
  {
    slug: "clothingpos",
    title: "ClothingPOS",
    category: "desktop-finance",
    status: "pre-release",
    year: "2025–present",
    summary:
      "A clothing retailer needed size and color variants, VAT-correct receipts, and stock that can't drift.",
    metric: { value: "1", label: "transaction per sale + stock move" },
    stack: ["WPF", ".NET 8", "MVVM", "EF Core", "SQLite"],
    links: {},
    honestStatus:
      "The core is done. Reports and settings screens are deferred, and the UI says so instead of showing fake screens.",
    sections: {
      background:
        "A desktop point-of-sale and inventory system for a clothing store, and the public proof of the .NET depth behind the rest of this portfolio.",
      problem:
        "A clothing retailer needed sizes and colors as real variants, VAT-correct receipts, and stock that can't drift.",
      solution:
        "WPF on .NET 8, where completing a sale deducts stock and writes the movement in the same DB transaction. VAT handles inclusive and exclusive pricing, payments can be split, voids restore stock and are audited, and permissions are enforced in the service layer, not just by hiding buttons.",
      architecture:
        "Clean layering: Domain (pure POCOs) → Application (services, DTOs, `Cart`/`DiscountMath`) → Infrastructure (EF Core, repositories, BCrypt) → App (the WPF composition root). A move from SQLite to SQL Server or Postgres would only touch Infrastructure. ViewModel-first navigation with CommunityToolkit.Mvvm and one generic `DialogHostWindow`, so adding a dialog means one ViewModel, one UserControl and one DataTemplate. Unit and integration test projects cover the solution.",
      challenges: [
        "Mixing DI-resolved and runtime parameters in dialog ViewModels. Fixed with `ActivatorUtilities.CreateInstance` for the one complex case.",
      ],
      lessons: [
        "Put the invariant where it can't be skipped: stock and sale commit together or not at all, and permission checks live in services rather than in the UI.",
      ],
      next: ["Build the deferred reports and settings screens."],
    },
  },
  {
    slug: "jet",
    title: "JET — Journal Entry Tool",
    category: "desktop-finance",
    status: "in-production",
    year: "2018–present",
    summary:
      "A fund accounting and NAV tool built as part of Opus's move toward straight-through processing.",
    metric: { value: "2018", label: "featured in Hedgeweek" },
    stack: [".NET", "C#"],
    links: {},
    confidential: true,
    sections: {
      background:
        "Built at Opus MNL Inc., a hedge fund administrator, where I have worked since 2016. JET is one of the fund accounting and NAV tools on my CV.",
      problem:
        "Opus was moving its fund accounting toward straight-through processing, and journal entries were part of that work.",
      solution: "I designed and built JET, the Journal Entry Tool, as the sole developer.",
      architecture:
        "A .NET / C# application. Details stay generic: this is internal fund-accounting software, so there are no client names and no internal screenshots here.",
      challenges: [
        "As the sole developer, I owned it from requirements and design through deployment and production support.",
      ],
      lessons: [
        "Hedgeweek featured JET in October 2018 as part of Opus's move toward straight-through processing.",
      ],
      next: ["Part of the Opus internal platform I continue to maintain."],
    },
  },
  {
    slug: "opus-internal-platform",
    title: "Opus internal platform",
    category: "desktop-finance",
    status: "in-production",
    year: "2016–present",
    summary:
      "35+ internal applications and APIs for hedge fund administration, owned from requirements to production support.",
    metric: { value: "30", label: "of 35+ apps as sole developer" },
    stack: ["C#", ".NET", "REST APIs", "MySQL", "SQL Server"],
    links: {},
    confidential: true,
    sections: {
      background:
        "Senior Software Engineer II at Opus MNL Inc. since September 2016. I design and build .NET applications for hedge fund administration, covering fund and portfolio accounting, investor relations, treasury and cyber security.",
      problem:
        "Each internal system needs an owner who knows it end to end, from requirements and design through deployment and production support.",
      solution:
        "I have delivered 35+ internal applications and APIs and am the sole developer and owner of 30 of them. Areas: Fund Accounting & NAV (JET, GL Import, NAV Inputs, Position Recon, Portfolio Import Tool, Allocation Import, Allocation Index Report); Treasury & Banking (Bank Recon Tool, Mass Wire Release, Banking Import Tool, Bank Account Opening, Bank Account Maintenance); Investor Relations (IR Hub / Investor Profile Management, Mass Redemption, Full Redemption, FA Distributions, Subpoena); APIs & Internal Platforms (Proxy API and ClickUp Time Tracking API in C# / MySQL, Compliance Hub, Composer, Ensemble, Launcher Application and others); HR & Performance (MOKRs & IDPs, Performance Management, Sales Target, Kudos, Employee Directory, Termination Wind Down).",
      architecture:
        ".NET / C# applications and REST APIs, including the Proxy API and ClickUp Time Tracking API built in C# on MySQL. Kept generic: these are internal systems.",
      challenges: [
        "Troubleshooting and resolving production issues quickly across many systems with a single owner.",
        "Working with the cyber security team to apply security best practices and run security assessments.",
      ],
      lessons: [
        "Unit tests with automated testing frameworks catch defects early, before they reach production support.",
        "AI coding assistants (Claude, GitHub Copilot) speed up coding, debugging, unit testing and documentation.",
      ],
      next: [
        "Mentor junior developers and conduct code reviews to keep team standards consistent.",
        "Ready to step into a Tech Lead role.",
      ],
    },
  },
  {
    slug: "pnb-financial-reporting",
    title: "PNB financial reporting",
    category: "early-career",
    status: "shipped",
    year: "2015–2016",
    summary:
      "Financial Report Packages and data-entry and upload tools for Philippine National Bank.",
    metric: { value: "5", label: "systems built" },
    stack: ["VB6", "VB.NET", "PostgreSQL", "SQL Server", "FTP"],
    links: {},
    sections: {
      background:
        "Consultant / Software Engineer at Philippine National Bank, through Teligent, from September 2015 to September 2016.",
      problem:
        "The bank needed its financial reports produced, and data entered and uploaded reliably.",
      solution:
        "Built FRP (Financial Report Packages) in VB6 / PostgreSQL to produce the bank's financial reports. Developed FADS Data Entry, ALS Upload Data Entry, FADS Consolidator and FM Upload in VB.NET with MS SQL Server and FTP file transfers.",
      architecture:
        "FRP: VB6 on PostgreSQL. FADS Data Entry, ALS Upload Data Entry, FADS Consolidator and FM Upload: VB.NET on MS SQL Server, with FTP file transfers.",
      challenges: [
        "Gathered requirements from business users, managed stakeholder expectations and kept a feedback loop for continuous improvement.",
        "Followed banking security and compliance rules throughout.",
      ],
      lessons: [
        "Provided user support, monitored systems, fixed technical issues and maintained full documentation.",
      ],
      next: ["The engagement ended in September 2016."],
    },
  },
  {
    slug: "pldt-reporting-automation",
    title: "PLDT reporting automation",
    category: "early-career",
    status: "shipped",
    year: "2015",
    summary: "Oracle reports and dashboards, plus automated Aftersales reporting, for PLDT.",
    metric: { value: "3", label: "tools delivered" },
    stack: ["Oracle", "C#", "VBA", "Task Scheduler"],
    links: {},
    sections: {
      background:
        "My first assignment: Project Business Analyst at PLDT, through WeSupport Inc., from April to September 2015.",
      problem: "The business needed Oracle data turned into reports and dashboards for decisions.",
      solution:
        "Built advanced reports and dashboards on Oracle. Developed Parameters (C# / Oracle) and Portal (C#), and automated Aftersales reporting with Oracle scripts, VBA and Task Scheduler.",
      architecture:
        "Oracle for data extraction and transformation; C# for Parameters and Portal; Oracle scripts, VBA and Windows Task Scheduler for the Aftersales reporting automation.",
      challenges: [
        "Gathered and prioritized requirements with stakeholders; ran gap and impact analyses to propose workable solutions.",
      ],
      lessons: ["This is where the automation habit started."],
      next: ["The assignment ended in September 2015."],
    },
  },
];
