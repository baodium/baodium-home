import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const ROUTES = ["/", "/labs", "/book", "/projects", "/news", "/about"];

for (const width of [1440, 1024] as const) {
  test(`page content left edge matches header wordmark at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });

    for (const path of ROUTES) {
      await page.goto(path);
      await expect(page.locator("#main, main").first()).toBeVisible({
        timeout: 30_000,
      });

      const wordmark = page.locator("header a").filter({ hasText: /BAODIUM/i }).first();
      await expect(wordmark).toBeVisible();
      const markLeft = (await wordmark.boundingBox())?.x ?? -1;

      // Prefer the primary page heading; it sits inside the shared Container.
      const heading = page.locator("#main h1, main h1").first();
      await expect(heading).toBeVisible();
      const contentLeft = (await heading.boundingBox())?.x ?? -1;

      expect(
        Math.abs(contentLeft - markLeft),
        `${path}@${width}: heading ${contentLeft} vs wordmark ${markLeft}`,
      ).toBeLessThanOrEqual(1);
    }
  });
}

test("labs format cards do not repeat their count in the body", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/labs");
  const cards = page.locator("#labs-formats-title").locator("..").locator("li a");
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i += 1) {
    const card = cards.nth(i);
    const text = ((await card.innerText()) ?? "").replace(/\s+/g, " ").trim();
    const countMatch = text.match(/(\d+)\s+(lessons|functions|labs)\b/i);
    if (!countMatch) continue;
    const number = countMatch[1]!;
    const after = text.slice(text.indexOf(countMatch[0]!) + countMatch[0]!.length);
    expect(after, `card body repeats ${number}`).not.toMatch(
      new RegExp(`\\b${number}\\b`),
    );
  }
});
