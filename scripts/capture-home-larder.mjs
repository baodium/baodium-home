/**
 * Capture Larder checkout-errors workspace at 2× in the failing state
 * for the home Labs section (brief §4.1.3).
 *
 * Targets in one frame:
 * 1. Shop payment error ("We couldn't take payment")
 * 2. amount_mismatch visible (Logs tab and/or resolution bar)
 * 3. Failing tests in the Code panel
 *
 * Usage: PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 node scripts/capture-home-larder.mjs
 */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

const base = process.env.PLAYWRIGHT_BASE_URL?.trim() || "http://127.0.0.1:3000";
const outDir = path.join(process.cwd(), "public", "home");
const outFile = path.join(outDir, "larder-workspace-failing@2x.png");

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

await page.goto(`${base}/sre-labs/larder/checkout-errors`, {
  waitUntil: "domcontentloaded",
  timeout: 60_000,
});
await page.waitForSelector("#main", { timeout: 30_000 });
await page.waitForTimeout(2_000);

// Open Maya's cart → checkout → pay to surface the shop error.
const cartButton = page.getByRole("button", { name: /Cart,/i });
if (await cartButton.count()) {
  await cartButton.first().click();
  await page.waitForTimeout(400);
}
const checkoutBtn = page.getByRole("button", { name: /Check out/i });
if (await checkoutBtn.count()) {
  await checkoutBtn.first().click();
  await page.waitForTimeout(400);
}
const payBtn = page.getByRole("button", { name: /^Pay /i });
if (await payBtn.count()) {
  await payBtn.first().click();
  await page.waitForTimeout(1_500);
}

// Run tests so the Code panel shows a failing suite, then leave Code open.
const codeTab = page.getByRole("tab", { name: /^Code$/i });
if (await codeTab.count()) {
  await codeTab.first().click();
  await page.waitForTimeout(400);
  const runTests = page.getByRole("button", { name: /Run tests/i });
  if (await runTests.count()) {
    await runTests.first().click();
    await page
      .getByText(/failing|failed|of \d+ failing/i)
      .first()
      .waitFor({ timeout: 20_000 })
      .catch(() => undefined);
    await page.waitForTimeout(800);
  }
}

const bodyText = await page.locator("body").innerText();
const checks = {
  amount_mismatch: /amount_mismatch/i.test(bodyText),
  shopError: /couldn.?t take payment/i.test(bodyText),
  failingTest: /failing|failed|Run tests/i.test(bodyText),
};
console.log("visibility checks:", checks);

const workspace =
  (await page.locator(".pl-workspace, .laboratory-shell, [data-lab-workspace]").first().elementHandle().catch(() => null)) ||
  (await page.locator("main").first().elementHandle());

if (!workspace) {
  throw new Error("Could not find workspace capture target");
}

await workspace.screenshot({ path: outFile, type: "png" });
console.log(`wrote ${outFile}`);
await browser.close();

const missing = Object.entries(checks)
  .filter(([, ok]) => !ok)
  .map(([name]) => name);
if (missing.length) {
  console.warn(`WARN: missing in capture text: ${missing.join(", ")}`);
  process.exitCode = 2;
}
