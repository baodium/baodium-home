/**
 * Capture Northlight + Porch workspace stills for the Labs product strip (Phase 5 / L2).
 * Larder reuses public/home/larder-workspace-failing@2x.png from Phase 4.
 *
 * Usage: PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 node scripts/capture-labs-products.mjs
 */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

const base = process.env.PLAYWRIGHT_BASE_URL?.trim() || "http://127.0.0.1:3000";
const outDir = path.join(process.cwd(), "public", "labs");
mkdirSync(outDir, { recursive: true });

const targets = [
  {
    path: "/sre-labs/northlight/stalls",
    out: path.join(outDir, "northlight-workspace@2x.png"),
  },
  {
    path: "/sre-labs/porch/signin",
    out: path.join(outDir, "porch-workspace@2x.png"),
  },
];

const browser = await chromium.launch();

for (const target of targets) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  await page.goto(`${base}${target.path}`, {
    waitUntil: "domcontentloaded",
    timeout: 60_000,
  });
  await page.waitForSelector("#main", { timeout: 30_000 });
  await page.waitForTimeout(2_000);

  const workspace =
    (await page
      .locator(".pl-workspace, .laboratory-shell, [data-lab-workspace]")
      .first()
      .elementHandle()
      .catch(() => null)) ||
    (await page.locator("main").first().elementHandle());

  if (!workspace) {
    throw new Error(`Could not find workspace for ${target.path}`);
  }

  await workspace.screenshot({ path: target.out, type: "png" });
  console.log(`wrote ${target.out}`);
  await page.close();
}

await browser.close();
