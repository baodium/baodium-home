import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("lessons list uses imperative titles and shared technique links", async ({
  page,
}) => {
  await page.goto("/labs/lessons");
  await expect(
    page.getByRole("heading", {
      name: "Set a 99.5% SLO for message sends",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Count slow 200s against an API SLO",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Decide which search failures page on-call",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Alert on ingest failures and missing telemetry",
    }),
  ).toBeVisible();
  await expect(page.getByText(/Whether these|Which call/)).toHaveCount(0);
  await expect(
    page.locator(".guided-related a").filter({ hasText: /Uses the same/ }),
  ).toHaveCount(8);
  await expect(page.locator(".guided-status").first()).toHaveText(
    /Not started|In progress|Passed/,
  );
});

test("chapter 1 book lab has one Step N of M and locked mode chrome", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/labs/book/chapter-1");
  await expect(page.getByText(/Lesson 1 of 2/)).toHaveCount(0);
  await expect(page.getByText(/^Step 1 of /)).toBeVisible();
  await page.getByRole("button", { name: "4. The pool", exact: true }).click();
  const guided = page.getByRole("button", { name: "Guided", exact: true });
  const practice = page.getByRole("button", { name: /Practice/ }).first();
  const challenge = page.getByRole("button", { name: /Challenge/ }).first();
  await expect(guided).toBeVisible();
  await expect(practice).toHaveAttribute("aria-disabled", "true");
  await expect(challenge).toHaveAttribute("aria-disabled", "true");
  await expect(practice).toHaveAttribute("aria-label", /locked/i);
  for (const label of await page
    .locator(".seg-btn.is-locked .seg-label")
    .allTextContents()) {
    expect(label).not.toMatch(/Finish Guided|Finish Practice/i);
    expect(label).toMatch(/Practice|Challenge/);
  }
  await expect(
    page.getByText(/Query time stayed near 70 ms while acquire p99/),
  ).toBeVisible();
});
