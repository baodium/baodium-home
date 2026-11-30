import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "node:path";
import { homeCopy } from "../content/copy/home";

test.use({ reducedMotion: "reduce" });

const ART = path.join(process.cwd(), "artifacts", "fix-pass");

async function shot(page: import("@playwright/test").Page, name: string) {
  await page.screenshot({ path: path.join(ART, name), fullPage: false });
}

test.describe("home hero", () => {
  test("title, book cover, no portrait scroll band, axe contrast", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page).toHaveTitle(homeCopy.metadataTitle);
    await expect(
      page.getByRole("heading", { level: 1, name: homeCopy.h1 }),
    ).toBeVisible();
    await expect(
      page
        .locator("section[aria-labelledby='home-hero-heading']")
        .getByRole("img", { name: /Cover of Practical System Design/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: "Adewale Obadimu", exact: true }),
    ).toHaveCount(0);
    await expect(
      page
        .locator("section[aria-labelledby='home-hero-heading']")
        .getByRole("link", { name: homeCopy.primaryCta, exact: true }),
    ).toBeVisible();
    await expect(
      page
        .locator("section[aria-labelledby='home-hero-heading']")
        .getByRole("link", { name: homeCopy.secondaryCta, exact: true }),
    ).toBeVisible();
    await expect(page.locator("main canvas")).toHaveCount(0);
    await expect(
      page.getByRole("img", { name: homeCopy.bookHeroGifAlt }),
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include("section[aria-labelledby='home-hero-heading']")
      .withTags(["wcag2aa", "wcag21aa"])
      .analyze();
    const contrast = results.violations.filter((v) => v.id === "color-contrast");
    expect(contrast, JSON.stringify(contrast, null, 2)).toEqual([]);

    await shot(page, "hero-1440.png");
  });

  for (const [w, h, name] of [
    [1024, 768, "hero-1024.png"],
    [768, 1024, "hero-768.png"],
    [390, 844, "hero-390.png"],
  ] as const) {
    test(`screenshot ${name}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");
      await shot(page, name);
    });
  }
});
