import { describe, expect, it } from "vitest";
import { lessons } from "../../content/registry";

function words(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9%.]+/g, " ")
      .split(/\s+/)
      .filter(Boolean),
  );
}

function overlapRatio(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const word of a) {
    if (b.has(word)) shared += 1;
  }
  const union = a.size + b.size - shared;
  return shared / union;
}

describe("lesson summaries", () => {
  it("no two summaries share more than 50% of their words", () => {
    const pairs: { a: string; b: string; ratio: number }[] = [];
    for (let i = 0; i < lessons.length; i += 1) {
      for (let j = i + 1; j < lessons.length; j += 1) {
        const left = lessons[i]!;
        const right = lessons[j]!;
        const ratio = overlapRatio(words(left.summary), words(right.summary));
        pairs.push({ a: left.id, b: right.id, ratio });
        expect(
          ratio,
          `${left.id} vs ${right.id}: overlap ${ratio.toFixed(3)}`,
        ).toBeLessThanOrEqual(0.5);
      }
    }
    expect(pairs.length).toBeGreaterThan(0);
  });

  it("every related incident link has a sharedTechnique", () => {
    for (const lesson of lessons) {
      if (lesson.relatedIncidentText) {
        expect(lesson.sharedTechnique, lesson.id).toBeTruthy();
      }
    }
  });
});
