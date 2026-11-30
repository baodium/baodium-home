import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const routes = ["/", "/labs", "/projects", "/news", "/about", "/book"];

for (const route of routes) {
  test(`no external icon on internal links (${route})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);
    const offenders = await page.evaluate(() => {
      const bad: string[] = [];
      document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((a) => {
        if (a.querySelector("[data-external-icon]")) {
          bad.push(a.getAttribute("href") ?? "");
        }
      });
      return bad;
    });
    expect(offenders).toEqual([]);
  });
}
