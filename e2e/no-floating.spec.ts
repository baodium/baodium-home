import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const routes = ["/", "/labs", "/book", "/projects", "/news", "/about"];

test("no unexpected fixed chrome at 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of routes) {
    await page.goto(route);
    const fixed = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll("body *").forEach((el) => {
        const style = getComputedStyle(el);
        if (style.position !== "fixed") return;
        if (el.tagName === "HEADER") return;
        if (el.closest("header")) return;
        if (el.getAttribute("role") === "dialog") return;
        if (el.closest("[role='dialog']")) return;
        // Book reader desk atmosphere is fixed by design (not chrome/UI chrome).
        if (el.classList.contains("book-reader-atmosphere")) return;
        if ((el as HTMLElement).offsetParent === null && style.display === "none") return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        out.push(
          `${el.tagName.toLowerCase()}.${el.className?.toString?.().slice(0, 40) ?? ""}:${el.getAttribute("aria-label") ?? ""}`,
        );
      });
      return out;
    });
    expect(fixed, route).toEqual([]);
  }
});

test("header menu opens and closes on mobile with focus return", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await expect(button).toBeVisible();
  await button.click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
  await expect(button).toBeFocused();
});
