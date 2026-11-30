import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { homeLabsCallouts } from "../content/copy/home-labs-callouts";

test.use({ reducedMotion: "reduce" });

type Target = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type Meta = { width: number; height: number; targets: Target[] };

test("home labs markers sit on capture targets", async ({ page }) => {
  const meta = JSON.parse(
    readFileSync(
      path.join(process.cwd(), "public/images/home/larder-workspace.json"),
      "utf8",
    ),
  ) as Meta;

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const img = page.locator("[data-home-labs-capture]");
  await expect(img).toBeVisible();
  const imgBox = await img.boundingBox();
  expect(imgBox).toBeTruthy();
  if (!imgBox) return;

  const scaleX = imgBox.width / meta.width;
  const scaleY = imgBox.height / meta.height;
  const centres: { x: number; y: number; id: string }[] = [];

  for (const callout of homeLabsCallouts) {
    const target = meta.targets.find((t) => t.id === callout.id);
    expect(target, callout.id).toBeTruthy();
    if (!target) continue;
    const marker = page.locator(`[data-home-labs-marker="${callout.id}"]`);
    await expect(marker).toBeVisible();
    const mBox = await marker.boundingBox();
    expect(mBox).toBeTruthy();
    if (!mBox) continue;
    const mx = mBox.x + mBox.width / 2;
    const my = mBox.y + mBox.height / 2;
    // Markers sit on a corner of the target; assert distance to the box (nearest point), not the centre.
    const left = imgBox.x + target.x * scaleX;
    const top = imgBox.y + target.y * scaleY;
    const right = left + target.width * scaleX;
    const bottom = top + target.height * scaleY;
    const cx = Math.min(Math.max(mx, left), right);
    const cy = Math.min(Math.max(my, top), bottom);
    const dist = Math.hypot(mx - cx, my - cy);
    expect(dist, `${callout.id} distance ${dist}`).toBeLessThanOrEqual(40);
    centres.push({ x: mx, y: my, id: callout.id });
  }

  for (let i = 0; i < centres.length; i++) {
    for (let j = i + 1; j < centres.length; j++) {
      const a = centres[i];
      const b = centres[j];
      if (!a || !b) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      expect(d, `${a.id} vs ${b.id}`).toBeGreaterThan(28);
    }
  }

  await expect(page.getByText(/amount_mismatch/)).toBeVisible();
});
