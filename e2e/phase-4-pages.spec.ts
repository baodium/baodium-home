/**
 * Phase 4: Home / Projects / News / About — routes, axe, screenshots.
 */
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
] as const;

const ROUTES = [
  { path: "/", h1: /Adewale Obadimu/i },
  { path: "/projects", h1: /^Projects$/i },
  { path: "/news", h1: /Press and milestones/i },
  { path: "/about", h1: /Adewale Obadimu/i },
] as const;

const OUT = path.join(process.cwd(), "artifacts", "phase-4");
mkdirSync(OUT, { recursive: true });

function slugFor(route: string): string {
  if (route === "/") return "home";
  return route.replace(/^\//, "").replace(/\//g, "__");
}

test.describe("phase-4 pages", () => {
  test.describe.configure({ mode: "serial" });

  for (const route of ROUTES) {
    test(`axe + screenshots ${route.path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("#main")).toBeVisible({ timeout: 30_000 });
      await expect(page.locator("h1").first()).toHaveText(route.h1);

      if (route.path === "/") {
        await expect(
          page.getByText(/01 Engineer|02 Philanthropist|03 Author/i),
        ).toHaveCount(0);
        await expect(
          page.getByRole("link", { name: "Read Chapter 1 free" }),
        ).toBeVisible();
        await expect(
          page.getByRole("link", { name: "Try an incident" }),
        ).toBeVisible();
        await expect(
          page.getByRole("link", { name: "See all incidents" }),
        ).toBeVisible();
        const callouts = page.locator("figure ol li");
        await expect(callouts).toHaveCount(3);
        await expect(callouts.nth(0)).toContainText(
          "Incident open: totals are off by a cent",
        );
        await expect(callouts.nth(1)).toContainText("amount_mismatch");
        await expect(callouts.nth(2)).toContainText("the failing test");
      }

      if (route.path === "/news") {
        await expect(page.getByText(/Featured news/i)).toHaveCount(0);
        await expect(page.getByText(/Queen Tonight/i)).toHaveCount(0);
      }

      if (route.path === "/about") {
        await expect(page.getByText(/01 Engineer|Philanthropist/i)).toHaveCount(
          0,
        );
      }

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(
        serious,
        serious.map((v) => `${v.id}: ${v.help}`).join("\n"),
      ).toEqual([]);

      for (const vp of VIEWPORTS) {
        await page.setViewportSize(vp);
        await page.waitForTimeout(150);
        await page.screenshot({
          path: path.join(OUT, `after-${slugFor(route.path)}-${vp.width}.png`),
          fullPage: true,
        });
      }
    });
  }
});
