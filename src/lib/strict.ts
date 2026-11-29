/**
 * Helpers for TypeScript strict flags (noUncheckedIndexedAccess /
 * exactOptionalPropertyTypes) without `any` or casual assertions.
 */

/** Result of dropping keys whose value is `undefined`. */
export type CompactDefined<T> = {
  [K in keyof T as undefined extends T[K]
    ? T[K] extends undefined
      ? never
      : K
    : K]: Exclude<T[K], undefined>;
};

/** Narrow `T | undefined` after an explicit runtime check. */
export function defined<T>(value: T | undefined | null, label = "value"): T {
  if (value === undefined || value === null) {
    throw new Error(`Expected ${label} to be defined`);
  }
  return value;
}

/** Narrow unknown JSON / message payloads to a plain object. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Array.isArray on unknown yields any[]; this predicate keeps unknown[]. */
export function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

/** Stringify values that are safe for `String()` without `[object Object]`. */
export function stringish(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") {
    return String(value);
  }
  if (value == null) return "";
  return "";
}

/** Index into a readonly array with a defined result or throw. */
export function at<T>(items: readonly T[], index: number, label = "index"): T {
  return defined(items[index], `${label}[${index}]`);
}

/**
 * Drop keys whose value is `undefined` so the result satisfies
 * exactOptionalPropertyTypes when assigning to types with optional fields.
 */
export function compactDefined<T extends Record<string, unknown>>(
  input: T,
): CompactDefined<T> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (value !== undefined) out[key] = value;
  }
  return out as CompactDefined<T>;
}
