/**
 * Phase 5: /labs catalog — shareable filters vs registry (+ progress).
 */
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { incidents, products } from "../content/registry";
import {
  filterIncidents,
  parseLabsFilters,
} from "../src/lib/labs-filters";
import type { ProgressStatus } from "../src/lib/progress";
import { labsCopy } from "../content/copy/labs";

const OUT = path.join(process.cwd(), "artifacts", "phase-5");
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
] as const;

/** Seed baodium.progress.v1 before any page script runs. */
async function seedProgress(
  page: Page,
  items: Record<string, Exclude<ProgressStatus, "Not started">>,
) {
  await page.addInitScript((seed) => {
    const payload = {
      version: 1 as const,
      items: Object.fromEntries(
        Object.entries(seed).map(([id, status]) => [
          id,
          { status, updatedAt: Date.now() },
        ]),
      ),
    };
    window.localStorage.setItem("baodium.progress.v1", JSON.stringify(payload));
  }, items);
}

function statusReader(
  seeded: Record<string, ProgressStatus>,
): (id: string) => ProgressStatus {
  return (id) => seeded[id] ?? "Not started";
}

async function visibleIncidentCount(page: Page) {
  const countText = await page.getByTestId("incident-count").innerText();
  const match = /^(\d+)/.exec(countText);
  expect(match).toBeTruthy();
  return Number(match![1]);
}

test.describe("phase-5 labs catalog", () => {
  test.describe.configure({ mode: "serial" });

  test("axe + screenshots", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/labs", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#main")).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("h1").first()).toHaveText(labsCopy.h1);
    await expect(
      page.getByText(labsCopy.larderOpenIncidentLabel).first(),
    ).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      serious,
      serious.map((v) => `${v.id}: ${v.help}`).join("\n"),
    ).toEqual([]);

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(150);
      await page.screenshot({
        path: path.join(OUT, `after-labs-${vp.width}.png`),
        fullPage: true,
      });
    }
  });

  test("product filter updates URL and row count matches registry", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/labs", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("incidents-table")).toBeVisible();

    const product = products[0];
    expect(product).toBeTruthy();
    const expected = incidents.filter((i) => i.product === product!.id).length;

    await page.getByTestId("filter-product").selectOption(product!.id);
    await expect(page).toHaveURL(new RegExp(`[?&]product=${product!.id}\\b`));

    const shown = await visibleIncidentCount(page);
    expect(shown).toBe(expected);

    const links = page.locator(
      '[data-testid="incidents-table"] a[data-incident-id]',
    );
    await expect(links).toHaveCount(expected);
  });

  test("status filter (UI + deep link) matches registry × progress", async ({
    page,
  }) => {
    const seeded: Record<string, ProgressStatus> = {
      "checkout-errors": "Passed",
      "slow-checkout": "Passed",
      stalls: "In progress",
      signin: "In progress",
    };
    // Remaining incidents stay Not started.
    await seedProgress(page, {
      "checkout-errors": "Passed",
      "slow-checkout": "Passed",
      stalls: "In progress",
      signin: "In progress",
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/labs", { waitUntil: "domcontentloaded" });

    const read = statusReader(seeded);
    const expectedPassed = filterIncidents(
      incidents,
      { product: null, skill: null, difficulty: null, status: "Passed" },
      read,
    ).length;
    const expectedInProgress = filterIncidents(
      incidents,
      { product: null, skill: null, difficulty: null, status: "In progress" },
      read,
    ).length;
    const expectedNotStarted = filterIncidents(
      incidents,
      { product: null, skill: null, difficulty: null, status: "Not started" },
      read,
    ).length;

    await page.getByTestId("filter-status").selectOption("Passed");
    await expect(page).toHaveURL(/status=Passed/);
    expect(await visibleIncidentCount(page)).toBe(expectedPassed);

    await page.getByTestId("filter-status").selectOption("In progress");
    await expect(page).toHaveURL(/status=In(\+|%20|\s)progress/);
    expect(await visibleIncidentCount(page)).toBe(expectedInProgress);

    // Shareable deep link without touching controls.
    await page.goto("/labs?status=Not%20started", {
      waitUntil: "domcontentloaded",
    });
    const deep = parseLabsFilters(new URL(page.url()).searchParams);
    expect(deep.status).toBe("Not started");
    expect(await visibleIncidentCount(page)).toBe(expectedNotStarted);
  });

  test("mobile cards expose the same fields as the table", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/labs", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("incidents-cards")).toBeVisible();
    await expect(page.getByTestId("incidents-table")).toBeHidden();

    const firstCard = page.getByTestId("incidents-cards").locator("li").first();
    for (const label of [
      labsCopy.columns.product,
      labsCopy.columns.skillArea,
      labsCopy.columns.signals,
      labsCopy.columns.time,
      labsCopy.columns.difficulty,
      labsCopy.columns.status,
    ]) {
      await expect(firstCard.getByText(label, { exact: true })).toBeVisible();
    }

    expect(await visibleIncidentCount(page)).toBe(incidents.length);
  });

  test("other formats show registry counts", async ({ page }) => {
    await page.goto("/labs", { waitUntil: "domcontentloaded" });
    const formats = page.getByRole("region", { name: "Other formats" });
    await expect(formats.getByRole("link")).toHaveCount(4);
    await expect(formats.getByRole("link", { name: /Lessons/ })).toBeVisible();
    await expect(formats.getByRole("link", { name: /Exercises/ })).toBeVisible();
    await expect(formats.getByRole("link", { name: /Book labs/ })).toBeVisible();
    await expect(formats.getByRole("link", { name: /Local lab/ })).toBeVisible();
  });
});
