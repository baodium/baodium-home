import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const routes = [
  "/",
  "/book",
  "/book/chapter-1",
  "/labs",
  "/labs/incidents/larder/checkout-errors",
  "/labs/lessons",
  "/labs/exercises",
  "/labs/book/chapter-1",
  "/projects",
  "/news",
  "/about",
];

test("no broken images on primary routes", async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of routes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.evaluate(async () => {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 300));
    });
    const broken = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src || img.alt),
    );
    expect(broken, route).toEqual([]);
  }
});
