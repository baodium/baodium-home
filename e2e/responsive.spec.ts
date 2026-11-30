import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

test.use({ reducedMotion: "reduce" });

const SIZES = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1440", width: 1440, height: 900 },
] as const;

const ROUTES = ["/", "/labs", "/book", "/projects", "/news", "/about"];

const outDir = path.join(process.cwd(), "artifacts", "fix-pass");

test.beforeAll(() => {
  mkdirSync(outDir, { recursive: true });
});

for (const size of SIZES) {
  test(`no horizontal overflow at ${size.name}`, async ({ page }) => {
    await page.setViewportSize({ width: size.width, height: size.height });

    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.locator("#main, main").first()).toBeVisible({
        timeout: 30_000,
      });

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });
      expect(overflow, `${route}@${size.name}`).toBe(false);

      const slug = route === "/" ? "home" : route.replace(/\//g, "_").replace(/^_/, "");
      await page.screenshot({
        path: path.join(outDir, `${slug}-${size.name}.png`),
        fullPage: true,
      });
    }
  });
}

test("labs incidents become cards below 768px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/labs");
  await expect(page.locator("#main")).toBeVisible();
  const cards = page.locator(".md\\:hidden li, [data-incident-card]");
  // Card list container from IncidentsCatalog
  await expect(page.locator("ul.md\\:hidden, .mt-\\[var\\(--space-4\\)\\].grid.md\\:hidden").first()).toBeVisible();
  await expect(page.locator("table").first()).toBeHidden();
});
