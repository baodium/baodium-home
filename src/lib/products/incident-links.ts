import { lessons } from "../../../content/registry";

/** Reverse-lookup a related lesson from registry relatedIncidentText. Omit when none matches. */
const NEEDLES: Record<string, string[]> = {
  "checkout-errors": ["checkout fails"],
  "slow-checkout": ["checkout latency"],
  "double-charge": ["double charge"],
  stalls: ["films that stall"],
  "cache-key": ["cache-key"],
  resume: ["resume lag"],
  signin: ["porch sign-in"],
};

export function relatedLessonForIncident(incidentId: string) {
  const needles = NEEDLES[incidentId];
  if (!needles) return undefined;
  return lessons.find((lesson) => {
    const text = lesson.relatedIncidentText.toLowerCase();
    return needles.some((needle) => text.includes(needle));
  });
}
