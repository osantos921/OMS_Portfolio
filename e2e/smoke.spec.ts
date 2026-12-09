import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Every route in plan §11, plus one work slug and one case-study slug.
const routes = [
  "/",
  "/about",
  "/work",
  "/work?category=saas",
  "/work/ark-tracking",
  "/case-studies",
  "/case-studies/ark-tenant-isolation",
  "/skills",
  "/experience",
  "/contact",
];

/**
 * Collects CSP violations: console messages that cite the policy, plus
 * `securitypolicyviolation` events recorded by an init script.
 * Note: off Vercel, /_vercel/insights and /_vercel/speed-insights 404 and
 * Chrome logs "Refused to execute script ... MIME type". That is nosniff on a
 * missing file, not CSP, so it is deliberately not matched here.
 */
async function watchCsp(page: Page) {
  const violations: string[] = [];
  page.on("console", (msg) => {
    if (/Content[- ]Security[- ]Policy/i.test(msg.text())) violations.push(msg.text());
  });
  await page.addInitScript(() => {
    const w = window as unknown as { __csp: string[] };
    w.__csp = [];
    document.addEventListener("securitypolicyviolation", (e) => {
      w.__csp.push(`${e.violatedDirective} blocked ${e.blockedURI}`);
    });
  });
  return async () => [
    ...violations,
    ...(await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp)),
  ];
}

async function seriousViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();
  return results.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} theme`, () => {
    test.use({ colorScheme });

    for (const route of routes) {
      test(`${route} renders, has one h1, passes axe`, async ({ page }) => {
        const cspViolations = await watchCsp(page);
        const response = await page.goto(route, { waitUntil: "networkidle" });
        expect(response?.status(), "HTTP status").toBe(200);

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("h1")).toBeVisible();
        await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));

        expect(await seriousViolations(page), "serious/critical axe violations").toEqual([]);
        expect(await cspViolations(), "CSP violations").toEqual([]);
      });
    }
  });
}

test.describe("360px viewport", () => {
  test.use({ viewport: { width: 360, height: 800 } });

  for (const route of routes) {
    test(`${route} has no horizontal page scroll`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
    });
  }

  test("mobile menu opens and keeps Contact visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Contact", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Case Studies" })).toBeVisible();
  });
});

test("category filter is server-side and shareable", async ({ page }) => {
  await page.goto("/work?category=saas");
  const cards = page.getByTestId("project-list").locator("article");
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole("link", { name: "SaaS & Platforms" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  await page.goto("/work");
  await expect(page.getByTestId("project-list").locator("article")).toHaveCount(9);
});

test("unknown routes return 404 with a heading", async ({ page }) => {
  for (const route of ["/does-not-exist", "/work/not-a-project", "/case-studies/nope"]) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page not found");
  }
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["permissions-policy"]).toContain("geolocation=()");
});

test("SEO: canonical, OG image, JSON-LD", async ({ page, request }) => {
  await page.goto("/work/vahub");
  await expect(page).toHaveTitle("VAHub · Oscar Santos");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/work\/vahub$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /\/work\/vahub\/opengraph-image/,
  );
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = ld.map((s) => (JSON.parse(s) as { "@type": string })["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Person", "SoftwareApplication"]));
  expect(ld.join("")).not.toContain("@example.com");

  await page.goto("/about");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /\/opengraph-image$/,
  );

  for (const path of ["/opengraph-image", "/work/vahub/opengraph-image"]) {
    const img = await request.get(path);
    expect(img.status(), path).toBe(200);
    expect(img.headers()["content-type"], path).toBe("image/png");
  }
});

test("copy email confirms through aria-live", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toHaveText("Email address copied.");
});
