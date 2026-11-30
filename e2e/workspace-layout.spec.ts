import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("at 1440 the Larder shop header stays on one line", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/labs/incidents/larder/checkout-errors");
  await expect(page.locator(".pl-workspace, .ws-root").first()).toBeVisible({
    timeout: 30_000,
  });

  const product = page.locator('[data-testid="product-pane"]');
  const logo = product.getByRole("button", { name: "Larder", exact: true });
  const cart = product.getByRole("button", { name: /Cart/i }).first();
  await expect(logo).toBeVisible({ timeout: 20_000 });
  await expect(cart).toBeVisible({ timeout: 20_000 });

  const logoBox = await logo.boundingBox();
  const cartBox = await cart.boundingBox();
  expect(logoBox).toBeTruthy();
  expect(cartBox).toBeTruthy();
  const logoMid = (logoBox?.y ?? 0) + (logoBox?.height ?? 0) / 2;
  const cartMid = (cartBox?.y ?? 0) + (cartBox?.height ?? 0) / 2;
  expect(Math.abs(cartMid - logoMid)).toBeLessThanOrEqual(4);

  await expect(page.getByRole("heading", { name: "Objective" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Resolution checks/i }),
  ).toBeVisible();
});

test("at 390px the narrow notice renders without horizontal scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/labs/incidents/larder/checkout-errors");
  await expect(
    page.getByText(/workspace needs a screen at least 1024/i),
  ).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("button", { name: /Copy link/i })).toBeVisible();
  await expect(page.locator(".ws-panels")).toHaveCount(0);

  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > window.innerWidth + 1;
  });
  expect(overflow).toBe(false);
});
