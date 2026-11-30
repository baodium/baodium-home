/**
 * F2: Capture Larder checkout-errors at 2× with Logs open (amount_mismatch),
 * shop error visible, and target boxes for numbered markers.
 *
 * Usage: PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 node scripts/capture-larder-workspace.mjs
 */
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const base = process.env.PLAYWRIGHT_BASE_URL?.trim() || "http://127.0.0.1:3000";
const outDir = path.join(process.cwd(), "public", "images", "home");
const outPng = path.join(outDir, "larder-workspace.png");
const outJson = path.join(outDir, "larder-workspace.json");

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

await page.goto(`${base}/labs/incidents/larder/checkout-errors`, {
  waitUntil: "networkidle",
  timeout: 60_000,
});
await page.waitForSelector("#main", { timeout: 30_000 });
await page.waitForTimeout(2000);

await page.getByRole("button", { name: /Cart, 2 items/ }).click();
await page.getByRole("button", { name: "Check out" }).click();
await page.getByRole("button", { name: "Pay $29.24" }).click();
const alert = page.getByRole("alert").filter({ hasText: /couldn.?t take payment/i });
await alert.waitFor({ timeout: 15_000 });

await page.getByRole("tab", { name: "Logs" }).click();
const search = page.getByPlaceholder(/Search words/);
await search.fill("amount_mismatch");
await page
  .locator(".pl-loglines li, [data-logline], .ops-events li")
  .filter({ hasText: /amount_mismatch/i })
  .first()
  .waitFor({ timeout: 15_000 });

const workspace = page.locator(".pl-workspace").first();
const workspaceVisible = await workspace.isVisible().catch(() => false);
const root = workspaceVisible ? workspace : page.locator("#main");
await root.waitFor({ state: "visible" });
const rootBox = await root.boundingBox();
if (!rootBox) throw new Error("workspace has no box");

async function relativeBox(locator, id) {
  const el = locator.first();
  await el.waitFor({ state: "visible", timeout: 10_000 });
  const box = await el.boundingBox();
  if (!box) throw new Error(`no box for ${id}`);
  const scale = 2; // deviceScaleFactor
  const x = Math.round((box.x - rootBox.x) * scale);
  const y = Math.round((box.y - rootBox.y) * scale);
  const width = Math.round(box.width * scale);
  const height = Math.round(box.height * scale);
  // Prefer top-left; if that sits on dense text mid-line, use top-right.
  const corner = width > 320 ? "top-right" : "top-left";
  return { id, x, y, width, height, corner };
}

const shopError = await relativeBox(alert, "shop-error");
const logLine = await relativeBox(
  page.locator(".pl-loglines li, [data-logline], .ops-events li").filter({ hasText: /amount_mismatch/i }),
  "amount-mismatch",
);
const successChart = page
  .getByText(/Checkout success|99\.5%|resolution/i)
  .first();
let objective;
try {
  objective = await relativeBox(successChart, "checkout-success");
} catch {
  objective = await relativeBox(
    page.locator(".pl-resolution, [data-resolution]").first(),
    "checkout-success",
  );
}

await root.screenshot({ path: outPng, type: "png" });
const targets = [shopError, logLine, objective];
writeFileSync(outJson, `${JSON.stringify({ width: Math.round(rootBox.width * 2), height: Math.round(rootBox.height * 2), targets }, null, 2)}\n`);
console.log(`wrote ${outPng}`);
console.log(`wrote ${outJson}`);

// F9: crop covering shop error + Logs panel for the /labs hero (≥560px display).
const { spawnSync } = await import("node:child_process");
const heroDir = path.join(process.cwd(), "public", "images", "labs");
mkdirSync(heroDir, { recursive: true });
const heroPng = path.join(heroDir, "larder-workspace-hero.png");
const xs = targets.map((t) => t.x);
const ys = targets.map((t) => t.y);
const rights = targets.map((t) => t.x + t.width);
const bottoms = targets.map((t) => t.y + t.height);
const pad = 48;
const cropX = Math.max(0, Math.min(...xs) - pad);
const cropY = Math.max(0, Math.min(...ys) - pad);
const cropW = Math.min(Math.round(rootBox.width * 2) - cropX, Math.max(...rights) - cropX + pad);
const cropH = Math.min(Math.round(rootBox.height * 2) - cropY, Math.max(...bottoms) - cropY + pad);
const crop = spawnSync(
  "magick",
  [outPng, "-crop", `${cropW}x${cropH}+${cropX}+${cropY}`, "+repage", heroPng],
  { encoding: "utf8" },
);
if (crop.status === 0) console.log(`wrote ${heroPng}`);
else console.warn("hero crop skipped:", crop.stderr || crop.error);

await browser.close();
