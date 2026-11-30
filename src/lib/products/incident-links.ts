import { lessons } from "../../../content/registry";

/** Reverse-lookup a related lesson from registry relatedIncidentText. Omit when none matches. */
const NEEDLES: Record<string, string[]> = {
  "slow-checkout": ["checkout became slow"],
  "double-charge": ["charged twice"],
  "cache-key": ["films take seconds"],
  signin: ["sent back to sign-in"],
};

export function relatedLessonForIncident(incidentId: string) {
  const needles = NEEDLES[incidentId];
  if (!needles) return undefined;
  return lessons.find((lesson) => {
    if (!lesson.sharedTechnique || !lesson.relatedIncidentText) return false;
    const text = lesson.relatedIncidentText.toLowerCase();
    return needles.some((needle) => text.includes(needle));
  });
}
