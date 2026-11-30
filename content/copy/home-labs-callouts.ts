import { z } from "zod";

/**
 * Home Labs section markers (F2). Numbers on the image; captions below.
 * Boxes live in public/images/home/larder-workspace.json (image pixels at 2×).
 */
const HomeLabsCalloutSchema = z.object({
  id: z.enum(["shop-error", "amount-mismatch", "checkout-success"]),
  label: z.string().min(1),
});

const HomeLabsCalloutsSchema = z.tuple([
  HomeLabsCalloutSchema,
  HomeLabsCalloutSchema,
  HomeLabsCalloutSchema,
]);

const data = [
  {
    id: "shop-error" as const,
    label: "The shop shows Maya's checkout failing: 'We couldn't take payment.'",
  },
  {
    id: "amount-mismatch" as const,
    label: "Payments logs each refusal as amount_mismatch.",
  },
  {
    id: "checkout-success" as const,
    label:
      "Checkout success drops below the 99.5% objective after storefront release 142.",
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
