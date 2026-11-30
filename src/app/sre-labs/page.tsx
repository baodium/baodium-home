import type { Metadata } from "next";
import { lessons } from "../../../content/registry";
import { lessonCount } from "../../../content/counts";
import { LabsShell } from "@/components/labs/LabsShell";
import { GuidedLessons, type RelatedIncident } from "@/components/sre/GuidedLessons";
import { findIncident, productById } from "@/lib/products/registry";
import type { SreLabKey } from "@/lib/sre/catalog";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Lessons",
  description: `${lessonCount} short browser lessons, each on one reliability technique: finding a slow call, error budgets, paging rules, retries, capacity, and canary releases.`,
  alternates: { canonical: `${site.url}/labs/lessons` },
};

/** Related incidents chosen for a named shared technique (brief §2.6 E3). */
const RELATED: Record<SreLabKey, [string, string]> = {
  instrument: ["northlight", "stalls"],
  slo: ["larder", "slow-checkout"],
  api: ["larder", "checkout-errors"],
  alert: ["porch", "signin"],
  analytics: ["northlight", "resume"],
  cascade: ["larder", "double-charge"],
  capacity: ["northlight", "cache-key"],
  deployment: ["porch", "signin"],
};

export default function SreLabsPage() {
  const related: Partial<Record<SreLabKey, RelatedIncident>> = {};
  for (const lesson of lessons) {
    const id = lesson.id as SreLabKey;
    const pair = RELATED[id];
    if (!pair) continue;
    const [productId, incidentId] = pair;
    const product = productById(productId);
    const incident = product ? findIncident(product.id, incidentId) : undefined;
    if (!product || !incident) continue;
    related[id] = {
      href: `/labs/incidents/${product.id}/${incident.id}`,
      label: lesson.relatedIncidentText,
    };
  }
  return (
    <LabsShell>
      <GuidedLessons related={related} />
    </LabsShell>
  );
}
