import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const CHAPTER_LABS = [
  "/labs/book/chapter-1",
  "/labs/book/chapter-2",
  "/labs/book/chapter-3",
  "/labs/book/chapter-4",
  "/labs/book/chapter-5",
  "/labs/book/chapter-6",
  "/labs/book/chapter-7",
  "/labs/book/chapter-12",
  "/labs/book/chapter-14",
];

test("chapter labs: tab count matches Step N of M heading", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const path of CHAPTER_LABS) {
    await page.goto(path);
    await expect(page.locator("#main, main, article").first()).toBeVisible({
      timeout: 30_000,
    });

    const heading = page.getByText(/^Step \d+ of \d+/).first();
    if ((await heading.count()) === 0) continue;

    const text = (await heading.textContent()) ?? "";
    const match = text.match(/Step (\d+) of (\d+)/);
    expect(match, `${path}: expected Step N of M in "${text}"`).toBeTruthy();
    const total = Number(match![2]);

    const tabs = page.getByRole("navigation", { name: "Steps" }).getByRole("button");
    const tabCount = await tabs.count();
    if (tabCount > 0) {
      expect(tabCount, `${path}: tabs vs heading total`).toBe(total);
    }

    // React Flow attribution must not sit in normal document flow as bare text.
    const bare = page.locator("body").getByText("React Flow", { exact: true });
    for (const node of await bare.all()) {
      const info = await node.evaluate((el) => {
        const style = window.getComputedStyle(el);
        const attribution = el.closest(".react-flow__attribution");
        return {
          inAttribution: Boolean(attribution),
          position: style.position,
        };
      });
      expect(
        info.inAttribution,
        `${path}: bare React Flow text must be in attribution`,
      ).toBe(true);
    }
  }
});

test("chapter-1 locked modes use aria-disabled and lock tooltips", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/labs/book/chapter-1");
  await page.getByRole("button", { name: /4\.\s*The pool/i }).click();

  const practice = page.getByRole("button", { name: /Practice/ }).first();
  const challenge = page.getByRole("button", { name: /Challenge/ }).first();
  await expect(practice).toHaveAttribute("aria-disabled", "true");
  await expect(challenge).toHaveAttribute("aria-disabled", "true");
  await expect(practice).toHaveAttribute(
    "title",
    "Finish Guided mode before Practice opens.",
  );
  await expect(challenge).toHaveAttribute(
    "title",
    "Finish Practice before Challenge opens.",
  );
});
