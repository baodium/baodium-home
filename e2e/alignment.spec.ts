import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

/** Marketing pages that share the site Header + Container gutter (not the book reader). */
const ROUTES = ["/", "/labs", "/projects", "/news", "/about"];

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

      const edges = await page.evaluate(() => {
        const mark = Array.from(document.querySelectorAll("header a")).find((a) =>
          /BAODIUM/i.test(a.textContent ?? ""),
        );
        const main = document.querySelector("#main, main");
        const container =
          (main?.querySelector("[data-container]") as HTMLElement | null) ?? null;
        if (!mark || !container) return null;
        const style = getComputedStyle(container);
        const rect = container.getBoundingClientRect();
        return {
          mark: mark.getBoundingClientRect().x,
          content: rect.left + parseFloat(style.paddingLeft || "0"),
        };
      });

      expect(edges, `${path}@${width}: missing wordmark or Container`).toBeTruthy();
      expect(
        Math.abs((edges?.content ?? 0) - (edges?.mark ?? 0)),
        `${path}@${width}: content ${edges?.content} vs wordmark ${edges?.mark}`,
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
