import { readStored, writeStored } from "@/lib/storage";
import { markOpened, markPassed } from "@/lib/progress";
import { isRecord } from "@/lib/strict";
import type { PracticeLanguage } from "./languages";
const KEY = "baodium-coding-progress-v1";
const EVENT = "baodium-coding-progress";
const LANGUAGE_KEY = "baodium-coding-language";
const LANGUAGE_EVENT = "baodium-coding-language";

/** Shared progress id for a distinct function (brief §4.4). */
export function exerciseProgressId(entrypoint: string): string {
  return `exercise:${entrypoint}`;
}
export type CodingProgress = Record<
  string,
  {
    status: "attempted" | "passed";
    updatedAt: number;
    passed: number;
    total: number;
  }
>;
const empty: CodingProgress = {};
let cachedRaw: string | null = null;
let cached: CodingProgress = empty;
export const codingServerSnapshot = () => empty;
export function loadCodingProgress(): CodingProgress {
  const raw = readStored(KEY);
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  cached = {};
  try {
    const value: unknown = JSON.parse(raw ?? "{}");
    if (!isRecord(value)) return cached;
    for (const [id, row] of Object.entries(value)) {
      if (!isRecord(row) || id === "__proto__") continue;
      if (
        (row.status !== "passed" && row.status !== "attempted") ||
        typeof row.updatedAt !== "number" ||
        !Number.isFinite(row.updatedAt) ||
        typeof row.passed !== "number" ||
        typeof row.total !== "number" ||
        row.total < 1 ||
        row.passed < 0 ||
        row.passed > row.total
      )
        continue;
      cached[id] = {
        status: row.status,
        updatedAt: row.updatedAt,
        passed: row.passed,
        total: row.total,
      };
    }
  } catch {
    /* Optional progress must not block practice. */
  }
  return cached;
}
export function subscribeCodingProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}
export function progressKey(
  id: string,
  language: PracticeLanguage = "python",
) {
  return language === "python" ? id : `${language}:${id}`;
}
export function loadPracticeLanguage(): PracticeLanguage {
  const stored = readStored(LANGUAGE_KEY);
  if (stored === "go" || stored === "typescript" || stored === "python")
    return stored;
  return "python";
}
export const languageServerSnapshot = (): PracticeLanguage => "python";
export function subscribePracticeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
}
export function storePracticeLanguage(language: PracticeLanguage) {
  writeStored(LANGUAGE_KEY, language);
  window.dispatchEvent(new Event(LANGUAGE_EVENT));
}
export function recordCodingRun(
  id: string,
  passed: number,
  total: number,
  fullSuite: boolean,
  language: PracticeLanguage = "python",
  entrypoint?: string,
) {
  const previous = loadCodingProgress();
  const key = progressKey(id, language);
  const prior = previous[key];
  const suitePassed = fullSuite && passed === total && total > 0;
  const row =
    suitePassed
      ? { status: "passed" as const, passed, total, updatedAt: Date.now() }
      : prior?.status === "passed"
        ? prior
        : {
            status: "attempted" as const,
            passed,
            total,
            updatedAt: Date.now(),
          };
  writeStored(KEY, JSON.stringify({ ...previous, [key]: row }));
  window.dispatchEvent(new Event(EVENT));
  if (entrypoint) {
    if (suitePassed) markPassed(exerciseProgressId(entrypoint));
    else markOpened(exerciseProgressId(entrypoint));
  }
}
export const draftKey = (id: string, language: PracticeLanguage = "python") =>
  language === "python"
    ? `baodium-coding-draft-v1:${id}`
    : `baodium-coding-draft-v1:${language}:${id}`;
