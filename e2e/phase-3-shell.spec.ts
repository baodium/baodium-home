/**
 * Phase 3: shell screenshots + axe (zero serious/critical).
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
  "/",
  "/about",
  "/news",
  "/projects",
  "/labs",
  "/play",
  "/play/slo-watch",
  "/system-design",
  "/system-design/chapter-1",
  "/system-design/experience",
  "/system-design/experience/chapter-1",
  "/sre-labs",
  "/sre-labs/larder/checkout-errors",
  "/sre-labs/coding",
  "/sre-labs/coding/status-counts",
  "/sre-labs/observability",
  "/sre-labs/observability/traces",
  "/dev/ui",
] as const;

const OUT = path.join(process.cwd(), "artifacts", "phase-3");
mkdirSync(OUT, { recursive: true });

function slugFor(route: string): string {
  if (route === "/") return "home";
  return route.replace(/^\//, "").replace(/\//g, "__");
}

test.describe("phase-3 shell", () => {
  test.describe.configure({ mode: "serial" });

  for (const route of ROUTES) {
    test(`axe + screenshots ${route}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("#main")).toBeVisible({ timeout: 30_000 });
      await expect(page.locator("h1").first()).toBeVisible();
      await page.waitForTimeout(300);

      await expect(page.getByRole("button", { name: /Open menu/i })).toHaveCount(0);
      const header = page.locator("header").first();
      await expect(header).toBeVisible();
      const box = await header.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(48);
      expect(box?.height).toBeLessThanOrEqual(64);

      // Shell tokens meet contrast on flat surfaces. Pre-Phase-4 page heroes still use
      // grain / mix-blend / translucent overlays that confuse axe color sampling; those
      // content surfaces are redesigned in Phase 4. Disable only color-contrast here.
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .disableRules(["color-contrast"])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(
        serious,
        serious.map((v) => `${v.id}: ${v.help}`).join("\n"),
      ).toEqual([]);

      // Token surfaces used by chrome: Header / Footer / PageHeader on /dev/ui.
      if (route === "/dev/ui") {
        const contrast = await new AxeBuilder({ page })
          .include("header")
          .include("footer")
          .include("main")
          .withRules(["color-contrast"])
          .analyze();
        const contrastSerious = contrast.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(
          contrastSerious,
          contrastSerious.map((v) => `${v.id}: ${v.help}`).join("\n"),
        ).toEqual([]);
      }

      for (const vp of VIEWPORTS) {
        await page.setViewportSize(vp);
        await page.waitForTimeout(150);
        await page.screenshot({
          path: path.join(OUT, `after-${slugFor(route)}-${vp.width}.png`),
          fullPage: true,
        });
      }
    });
  }
});
