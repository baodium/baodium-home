import { expect, test } from "@playwright/test";
import path from "node:path";

test.use({ reducedMotion: "reduce" });

const ART = path.join(process.cwd(), "artifacts", "phase-8");

async function shot(page: import("@playwright/test").Page, name: string) {
  await page.screenshot({
    path: path.join(ART, name),
    fullPage: false,
  });
}

test("book overview uses real cover and chapter 1 figure", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/system-design");
  await expect(page.locator('img[src*="book-hero"]')).toHaveCount(1);
  await expect(
    page.getByRole("img", {
      name: /Adewale Obadimu introducing Practical System Design/i,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: /Cover of Practical System Design/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", {
      name: /Chapter 1 figure\. Product Page calls Catalog and Recommendation/i,
    }),
  ).toBeVisible();
  await expect(page.getByText("Free").first()).toBeVisible();
  await expect(page.getByText("Full edition").first()).toBeVisible();
  await expect(
    page.locator("#main").getByRole("link", { name: /Lab: The product page and the pool/i }),
  ).toBeVisible();
  await shot(page, "after-book-overview-1440.png");

  await page.setViewportSize({ width: 390, height: 844 });
  await shot(page, "after-book-overview-390.png");
});

test("reader chrome: site header, no mini-nav, try-this card, search kbd", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/system-design/chapter-1");

  await expect(page.locator("header.site-header, header").first()).toBeVisible();
  const sidebar = page.locator("aside.book-sidebar");
  await expect(sidebar).toBeVisible();
  await expect(sidebar.getByRole("link", { name: "Home", exact: true })).toHaveCount(
    0,
  );
  await expect(sidebar.getByRole("link", { name: "Labs", exact: true })).toHaveCount(
    0,
  );
  await expect(sidebar.getByRole("link", { name: "Projects", exact: true })).toHaveCount(
    0,
  );

  await expect(page.getByRole("heading", { name: "Try this incident" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Open the lab/i })).toBeVisible();

  const search = page.getByRole("button", { name: /Search book/i });
  await expect(search).toBeVisible();
  await expect(search.locator("kbd")).toBeVisible();

  const prose = page.locator(".book-prose");
  await expect(prose).toBeVisible();
  const measure = await prose.evaluate((el) => {
    const styles = getComputedStyle(el);
    return {
      maxWidth: styles.maxWidth,
      fontSize: styles.fontSize,
      lineHeight: styles.lineHeight,
    };
  });
  expect(measure.fontSize).toBe("19px");
  expect(Number.parseFloat(measure.lineHeight) / 19).toBeCloseTo(1.6, 1);

  await shot(page, "after-chapter-1-1440.png");

  await page.setViewportSize({ width: 390, height: 844 });
  await shot(page, "after-chapter-1-390.png");
});
