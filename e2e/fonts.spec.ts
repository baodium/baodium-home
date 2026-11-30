import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const ALLOWED = ["Geist", "Geist Mono", "Newsreader"];
const ROUTES = [
  "/",
  "/labs",
  "/book",
  "/book/chapter-1",
  "/projects",
  "/news",
  "/about",
  "/labs/book/chapter-1",
];

test("computed fonts are Geist, Geist Mono, or Newsreader", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const path of ROUTES) {
    await page.goto(path);
    await expect(page.locator("#main, main").first()).toBeVisible({
      timeout: 30_000,
    });

    const bad = await page.evaluate((allowed) => {
      const out: { tag: string; family: string; text: string }[] = [];
      const nodes = document.body.querySelectorAll("h1,h2,h3,p,a,button,li,span,label,td,th");
      for (const el of nodes) {
        const text = (el.textContent ?? "").trim();
        if (!text || text.length > 80) continue;
        const family = getComputedStyle(el).fontFamily;
        const first = family.split(",")[0]?.replace(/["']/g, "").trim() ?? "";
        if (!allowed.some((name) => first === name || first.startsWith(name))) {
          out.push({ tag: el.tagName, family: first, text: text.slice(0, 40) });
        }
      }
      return out.slice(0, 8);
    }, ALLOWED);

    expect(bad, `${path}: unexpected fonts ${JSON.stringify(bad)}`).toEqual([]);

    if (!path.startsWith("/book") && !path.startsWith("/labs/book")) {
      const newsreader = await page.evaluate(() => {
        const nodes = [...document.body.querySelectorAll("*")];
        return nodes.some((el) => {
          const text = (el.textContent ?? "").trim();
          if (!text) return false;
          const first = getComputedStyle(el).fontFamily.split(",")[0]?.replace(/["']/g, "").trim();
          return first === "Newsreader";
        });
      });
      expect(newsreader, `${path}: Newsreader only on book/chapter-lab`).toBe(false);
    }
  }
});
