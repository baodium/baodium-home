import { readStored, writeStored } from "@/lib/storage";
import { markOpened, markPassed } from "@/lib/progress";
import { SRE_LESSONS, type SreLabKey, type SreMode } from "@/lib/sre/catalog";
import { isRecord } from "@/lib/strict";

/** Shared progress id for a lesson (brief §4.4). */
export function lessonProgressId(id: SreLabKey): string {
  return `lesson:${id}`;
}

const KEY = "baodium-sre-progress-v1";
const EVENT = "baodium-sre-progress";
export type SreProgress = Partial<
  Record<
    SreLabKey,
    {
      opened: boolean;
      completedModes: SreMode[];
      updatedAt: number;
      evidence?: string;
    }
  >
>;
const EMPTY: SreProgress = {};
let cachedRaw: string | null = null;
let cache = EMPTY;
export const sreServerSnapshot = () => EMPTY;
export function loadSreProgress(): SreProgress {
  const raw = readStored(KEY);
  if (raw === cachedRaw) return cache;
  cachedRaw = raw;
  cache = {};
  try {
    const parsed: unknown = JSON.parse(raw ?? "{}");
    if (!isRecord(parsed)) return cache;
    for (const { id } of SRE_LESSONS) {
      const item = parsed[id];
      if (!isRecord(item)) continue;
      const completedModes = Array.isArray(item.completedModes)
        ? item.completedModes.filter(
            (mode: unknown): mode is SreMode =>
              mode === "guided" ||
              mode === "practice" ||
              mode === "challenge",
          )
        : [];
      cache[id] = {
        opened: item.opened === true,
        completedModes,
        updatedAt:
          typeof item.updatedAt === "number" && Number.isFinite(item.updatedAt)
            ? item.updatedAt
            : 0,
        ...(typeof item.evidence === "string" ? { evidence: item.evidence } : {}),
      };
    }
  } catch {
    /* Corrupt progress is optional, never a blocked lesson. */
  }
  return cache;
}
export function subscribeSreProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}
export function recordSreProgress(
  id: SreLabKey,
  mode?: SreMode,
  evidence?: string,
) {
  const previous = loadSreProgress();
  const modes = previous[id]?.completedModes ?? [];
  const completedModes =
    mode && !modes.includes(mode) ? [...modes, mode] : modes;
  const next: SreProgress = {
    ...previous,
    [id]: {
      opened: true,
      completedModes,
      updatedAt: Date.now(),
      evidence: evidence ?? previous[id]?.evidence,
    },
  };
  cachedRaw = JSON.stringify(next);
  cache = next;
  writeStored(KEY, cachedRaw);
  window.dispatchEvent(new Event(EVENT));
  // Bridge onto the shared progress model (Not started / In progress / Passed).
  if (completedModes.length > 0) markPassed(lessonProgressId(id));
  else markOpened(lessonProgressId(id));
}
