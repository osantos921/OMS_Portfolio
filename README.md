# Oscar Santos — developer portfolio

A fully static portfolio site: home with a "decision log" hero, project pages built on a
7-part template, long-form MDX case studies, skills linked to the projects that prove them,
an experience timeline with a CV download, and a contact page.

The full content and design spec is [`docs/PORTFOLIO_PLAN.md`](docs/PORTFOLIO_PLAN.md).

**Stack:** Next.js 15 (App Router, every route static/SSG) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · shadcn/ui (Radix) · Motion · next-themes · Geist · Zod 4 · MDX
(`@next/mdx`) · Vercel Analytics + Speed Insights · Playwright + axe.

## Run it

Requires Node 24 and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script              | What it does                                                       |
| ------------------- | ------------------------------------------------------------------ |
| `npm run dev`       | Dev server                                                         |
| `npm run build`     | Production build (fails on invalid content)                        |
| `npm run start`     | Serve the production build                                         |
| `npm run lint`      | ESLint, zero warnings allowed                                      |
| `npm run typecheck` | `tsc --noEmit`                                                     |
| `npm run format`    | Prettier (with the Tailwind class sorter)                          |
| `npm run test:e2e`  | Builds, starts on port 3210, runs the Playwright smoke + axe suite |

First time running the tests: `npx playwright install chromium`. If port 3210 is taken,
run `PORT=4321 npm run test:e2e`.

## Where content lives

Everything editable is in `content/`. Pages never hard-code facts.

| File                              | What                                                           |
| --------------------------------- | -------------------------------------------------------------- |
| `content/site.ts`                 | Name, title, email, social links, CV path, availability        |
| `content/projects.ts`             | All projects, in display order                                 |
| `content/case-studies/index.ts`   | Case-study metadata (title, description, date, project)        |
| `content/case-studies/<slug>.mdx` | Case-study body. `##` headings become the sticky TOC           |
| `content/experience.ts`           | Experience timeline (newest first)                             |
| `content/skills.ts`               | Skill groups; each skill lists the project slugs that prove it |
| `public/cv/oscar-santos-cv.pdf`   | The CV (not committed yet, see TODOs)                          |

All content is parsed with the Zod schemas in `lib/schema.ts` when the build starts
(`lib/content.ts`). A summary over 140 characters, an unknown category, a skill pointing at a
project that doesn't exist, or a confidential project with a repo link fails `npm run build`.

## Add a project

1. Add an object to `content/projects.ts`. Required: `slug` (lowercase, dashes), `title`,
   `category` (`saas` | `client` | `desktop-finance` | `early-career`), `status`
   (`shipped` | `in-production` | `pre-release` | `paused`), `year`, `summary` (≤140 chars,
   the problem in one line), `metric` (`{ value, label }`), `stack`, `links`, and all seven
   `sections` (background, problem, solution, architecture, challenges, lessons, next).
2. Optional: `featured: true` (home page; keep it to three), `honestStatus` (renders an
   "Honest status" callout), `confidential: true` (employer work: no screenshots or links).
3. Use backticks in section text for inline code.
4. `npm run build`. The page, its OG image and its sitemap entry are generated.

To add a case study: add metadata to `content/case-studies/index.ts`, write
`content/case-studies/<slug>.mdx` (start with `##` headings, no `#`), and set
`links.caseStudy` on the project. `<Callout type="decision" | "status" title="...">` and
`<ArchitectureFigure />` are available in MDX without imports.

## Architecture notes

- **Static everywhere.** `/work?category=saas` stays shareable and works without JS:
  `middleware.ts` rewrites it to the pre-rendered `/work/category/saas` page, so `/work`
  never reads `searchParams` and remains static.
- **Client components** are only `ThemeToggle`, `MobileNav`, `CopyEmail`, `DecisionLog` and
  the `Providers` wrapper (next-themes + tooltip provider). Everything else is a Server
  Component. The DecisionLog's animation engine is lazy-loaded.
- **Security headers** (`next.config.ts`): CSP, `nosniff`, referrer policy, permissions
  policy, frame denial. The CSP allows `'unsafe-inline'` scripts because static pages
  can't carry per-request nonces (Next's inline RSC payload and the next-themes no-flash
  script need it).
- Locally, `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` 404. Vercel
  serves them in production. That's expected.

## Deploy (Vercel)

1. Push this folder to a GitHub repository (public, since the source is part of the pitch).
2. In Vercel, **Add New → Project**, import the repo. Framework preset: Next.js. No build
   settings to change.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` (Production) with the final origin,
   e.g. `https://oscarsantos.dev`. It drives canonical URLs, the sitemap, OG URLs and JSON-LD.
4. **Domains:** add the domain, redirect `www` to the apex. HTTPS is automatic.
5. Enable **Web Analytics** and **Speed Insights** in the project dashboard. The components
   are already in the root layout.
6. Rollback: "Promote" a previous deployment in the Vercel dashboard.

## TODO placeholders before launch

- [ ] `content/site.ts` → `email` is `you@example.com`. Replace with the public address.
- [ ] `content/site.ts` → `links.linkedin` is a placeholder URL.
- [x] `content/site.ts` → `links.github` set to github.com/osantos921.
- [x] `content/site.ts` → `links.source` set to github.com/osantos921/OMS_Portfolio.
- [ ] `public/cv/oscar-santos-cv.pdf` → drop the CV PDF here (the links already point to it).
- [ ] `NEXT_PUBLIC_SITE_URL` → set the real domain in Vercel (falls back to
      `http://localhost:3000`).
- [ ] Screenshots → add to `public/images/work/<slug>/` and render them with `next/image`
      on non-confidential project pages (ARK, VAHub, STSN, ClothingPOS).
- [ ] Repo links → add `links.repo` once ClothingPOS / an extracted ARK module are public.
- [ ] `content/experience.ts` → paste the PNB and PLDT CV bullets verbatim.
- [ ] ⚠ items from plan §0: STSN relationship (client / side project / volunteer),
      independent-work dates ("2025–present"), STSN Website status (currently
      "pre-release"), the "Working remotely" skills group, and which project backs TOTP
      (`content/skills.ts`).
- [ ] Before linking VAHub from a CV or profile, set up a dedicated demo account
      (plan §16 weakness #3).
