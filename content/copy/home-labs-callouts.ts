import { z } from "zod";

/**
 * Home Labs section pins (brief §4.1.3 + L3). Wording is brief-only — do not invent.
 * Order is the ordered annotation sequence on the Larder failing capture.
 */
const HomeLabsCalloutSchema = z.object({
  id: z.enum(["shop-error", "amount-mismatch", "failing-test"]),
  label: z.string().min(1),
  /** Percent of figure width/height for the pin tip (0–100). Tuned to the 2× capture. */
  tip: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  /** Percent for the callout label anchor. */
  labelAt: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
});

const HomeLabsCalloutsSchema = z.tuple([
  HomeLabsCalloutSchema,
  HomeLabsCalloutSchema,
  HomeLabsCalloutSchema,
]);

const data = [
  {
    id: "shop-error" as const,
    // Brief L3 (preferred shop callout) — payment alert + off-by-a-cent total.
    label: "Incident open: totals are off by a cent",
    tip: { x: 22, y: 52 },
    labelAt: { x: 3, y: 28 },
  },
  {
    id: "amount-mismatch" as const,
    // Brief §4.1.3 — keep amount_mismatch literal (resolution check + logs wording).
    label: "the amount_mismatch line in the logs",
    tip: { x: 28, y: 8 },
    labelAt: { x: 48, y: 6 },
  },
  {
    id: "failing-test" as const,
    // Brief §4.1.3 — Code panel test failures.
    label: "the failing test",
    tip: { x: 72, y: 78 },
    labelAt: { x: 78, y: 62 },
  },
];

const parsed = HomeLabsCalloutsSchema.safeParse(data);
if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`content/copy/home-labs-callouts.ts validation failed:\n${detail}`);
}

export const homeLabsCallouts = parsed.data;
export type HomeLabsCallout = (typeof homeLabsCallouts)[number];
