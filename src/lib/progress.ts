import { useSyncExternalStore } from "react";
import { z } from "zod";
import { readStored, writeStored } from "@/lib/storage";
import { isRecord } from "@/lib/strict";

/** Shared practice status vocabulary (brief §4.4 / registry statusLabels). */
export const ProgressStatusSchema = z.enum([
  "Not started",
  "In progress",
  "Passed",
]);
export type ProgressStatus = z.infer<typeof ProgressStatusSchema>;

const StoredItemSchema = z.object({
  status: z.enum(["In progress", "Passed"]),
  updatedAt: z.number().finite(),
});

const ProgressV1Schema = z.object({
  version: z.literal(1),
  items: z.record(StoredItemSchema),
});

type ProgressV1 = z.infer<typeof ProgressV1Schema>;

const KEY = "baodium.progress.v1";
const LEGACY_PRODUCT_KEY = "baodium.product-labs.v1";
const LEGACY_SRE_KEY = "baodium-sre-progress-v1";
const EVENT = "baodium-progress";

const EMPTY: ProgressV1 = { version: 1, items: {} };

let cache: ProgressV1 | null = null;

function notify() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(EVENT));
  }
}

function migrateLegacyProductProgress(): ProgressV1["items"] {
  const raw = readStored(LEGACY_PRODUCT_KEY);
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value)) return {};
    const items: ProgressV1["items"] = {};
    for (const [id, row] of Object.entries(value)) {
      if (id === "__proto__" || !isRecord(row)) continue;
      const resolvedAt = row.resolvedAt;
      if (typeof resolvedAt === "number" && Number.isFinite(resolvedAt)) {
        items[id] = { status: "Passed", updatedAt: resolvedAt };
      }
    }
    return items;
  } catch {
    return {};
  }
}

/** Migrate lesson progress from the SRE-specific key into lesson:* ids. */
function migrateLegacySreProgress(): ProgressV1["items"] {
  const raw = readStored(LEGACY_SRE_KEY);
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value)) return {};
    const items: ProgressV1["items"] = {};
    for (const [id, row] of Object.entries(value)) {
      if (id === "__proto__" || !isRecord(row)) continue;
      const modes = Array.isArray(row.completedModes) ? row.completedModes : [];
      const updatedAt =
        typeof row.updatedAt === "number" && Number.isFinite(row.updatedAt)
          ? row.updatedAt
          : Date.now();
      if (modes.length > 0) {
        items[`lesson:${id}`] = { status: "Passed", updatedAt };
      } else if (row.opened === true) {
        items[`lesson:${id}`] = { status: "In progress", updatedAt };
      }
    }
    return items;
  } catch {
    return {};
  }
}

function mergeItems(...maps: ProgressV1["items"][]): ProgressV1["items"] {
  const items: ProgressV1["items"] = {};
  for (const map of maps) {
    for (const [id, row] of Object.entries(map)) {
      const prior = items[id];
      if (!prior) {
        items[id] = row;
        continue;
      }
      // Passed wins; otherwise keep the newer In progress.
      if (prior.status === "Passed") continue;
      if (row.status === "Passed" || row.updatedAt >= prior.updatedAt) {
        items[id] = row;
      }
    }
  }
  return items;
}

function parseStored(raw: string | null): ProgressV1 {
  const legacy = mergeItems(
    migrateLegacyProductProgress(),
    migrateLegacySreProgress(),
  );
  if (!raw) {
    if (Object.keys(legacy).length === 0) return EMPTY;
    return { version: 1, items: legacy };
  }
  try {
    const value: unknown = JSON.parse(raw);
    const parsed = ProgressV1Schema.safeParse(value);
    if (parsed.success) {
      return { version: 1, items: mergeItems(legacy, parsed.data.items) };
    }
  } catch {
    /* fall through */
  }
  if (Object.keys(legacy).length === 0) return EMPTY;
  return { version: 1, items: legacy };
}

function read(): ProgressV1 {
  if (cache) return cache;
  cache = parseStored(readStored(KEY));
  // Persist a one-time migration so later reads stay on the versioned key.
  if (!readStored(KEY) && Object.keys(cache.items).length > 0) {
    writeStored(KEY, JSON.stringify(cache));
  }
  return cache;
}

function write(next: ProgressV1) {
  cache = next;
  writeStored(KEY, JSON.stringify(next));
  notify();
}

export function loadProgress(): ProgressV1 {
  if (typeof window === "undefined") return EMPTY;
  return read();
}

export function progressServerSnapshot(): ProgressV1 {
  return EMPTY;
}

export function subscribeProgress(onChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function getStatus(itemId: string, store: ProgressV1 = loadProgress()): ProgressStatus {
  return store.items[itemId]?.status ?? "Not started";
}

export function setProgress(itemId: string, status: ProgressStatus) {
  if (typeof window === "undefined") return;
  const current = read();
  if (status === "Not started") {
    const items: ProgressV1["items"] = {};
    for (const [id, row] of Object.entries(current.items)) {
      if (id === itemId) continue;
      items[id] = row;
    }
    write({ version: 1, items });
    return;
  }
  write({
    version: 1,
    items: {
      ...current.items,
      [itemId]: { status, updatedAt: Date.now() },
    },
  });
}

/** Mark an item in progress unless it already passed. */
export function markOpened(itemId: string) {
  if (getStatus(itemId) === "Passed") return;
  setProgress(itemId, "In progress");
}

export function markPassed(itemId: string) {
  setProgress(itemId, "Passed");
}

/** Hook: status for one practice item. */
export function useProgress(itemId: string): ProgressStatus {
  const store = useSyncExternalStore(
    subscribeProgress,
    loadProgress,
    progressServerSnapshot,
  );
  return getStatus(itemId, store);
}

/** Hook: full progress map for list/filter UIs. */
export function useProgressStore(): ProgressV1 {
  return useSyncExternalStore(
    subscribeProgress,
    loadProgress,
    progressServerSnapshot,
  );
}

/** Test/helper: replace the entire store (versioned). */
export function replaceProgressForTests(items: Record<string, ProgressStatus>) {
  const nextItems: ProgressV1["items"] = {};
  for (const [id, status] of Object.entries(items)) {
    if (status === "Not started") continue;
    nextItems[id] = { status, updatedAt: Date.now() };
  }
  write({ version: 1, items: nextItems });
}

/** Test helper: drop the in-memory cache so the next read hits storage. */
export function resetProgressCacheForTests() {
  cache = null;
}

/** Count items whose status matches, using a status reader. */
export function countByStatus(
  itemIds: readonly string[],
  status: ProgressStatus,
  readStatus: (id: string) => ProgressStatus = getStatus,
): number {
  return itemIds.filter((id) => readStatus(id) === status).length;
}
