/**
 * Phase 0: write baseline screenshots only (no visual diffs).
 * Desktop 1440×900 and mobile 390×844 for every public App Router page.
 */
import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PRODUCT_ORDER, PRODUCTS } from "../src/lib/products/registry";
import { playGames } from "../src/data/play-games";
import { OBSERVABILITY_COURSE } from "../src/lib/sre/observability-course";
import { CODING_PROBLEMS, CODING_CATEGORIES } from "../src/lib/labs/coding";
import { SHORT_LABS } from "../src/lib/experience/short-labs/catalog";
import { getAllSlugs } from "../src/lib/book/catalog";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
] as const;

function publicRoutes(): string[] {
  const routes = [
    "/",
    "/about",
    "/news",
    "/projects",
    "/labs",
    "/play",
    "/system-design",
    "/system-design/experience",
    "/system-design/experience/chapter-1",
    "/system-design/experience/chapter-3",
    "/sre-labs",
    "/sre-labs/coding",
    "/sre-labs/observability",
    "/sre-labs/slo",
    "/sre-labs/instrument",
    "/sre-labs/deployment",
    "/sre-labs/cascade",
    "/sre-labs/api",
    "/sre-labs/capacity",
    "/sre-labs/analytics",
    "/sre-labs/alert",
  ];
  for (const id of PRODUCT_ORDER) {
    routes.push(`/sre-labs/${id}`);
    for (const incident of PRODUCTS[id].incidents) {
      routes.push(`/sre-labs/${id}/${incident.id}`);
    }
  }
  for (const game of playGames) routes.push(`/play/${game.slug}`);
  for (const lesson of OBSERVABILITY_COURSE) {
    routes.push(`/sre-labs/observability/${lesson.slug}`);
  }
  for (const category of CODING_CATEGORIES) {
    for (const problem of CODING_PROBLEMS.filter((p) => p.category === category)) {
      routes.push(`/sre-labs/coding/${problem.id}`);
    }
  }
  for (const lab of SHORT_LABS) {
    routes.push(`/system-design/experience/${lab.slug}`);
  }
  for (const slug of getAllSlugs()) {
    routes.push(`/system-design/${slug}`);
  }
  return routes;
}

function slugFor(route: string): string {
  if (route === "/") return "home";
  return route.replace(/^\//, "").replace(/\//g, "__");
}

const OUT = path.join(process.cwd(), "artifacts", "phase-0");
mkdirSync(OUT, { recursive: true });

const routes = publicRoutes();

test.describe("phase-0 baselines", () => {
  test.describe.configure({ mode: "serial" });

  for (const route of routes) {
    for (const vp of VIEWPORTS) {
      const file = `before-${slugFor(route)}-${vp.width}x${vp.height}.png`;
      test(`${route} @ ${vp.width}x${vp.height}`, async ({ page }) => {
        test.setTimeout(90_000);
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const res = await page.goto(route, { waitUntil: "domcontentloaded" });
        expect(res, `response for ${route}`).toBeTruthy();
        expect(
          res!.status(),
          `${route} status`,
        ).toBeLessThan(400);
        await page.waitForTimeout(400);
        try {
          await page.waitForLoadState("networkidle", { timeout: 8_000 });
        } catch {
          /* client labs may keep connections open */
        }
        await page.screenshot({
          path: path.join(OUT, file),
          fullPage: true,
        });
      });
    }
  }
});
