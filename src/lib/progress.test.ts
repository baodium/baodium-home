import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  countByStatus,
  getStatus,
  loadProgress,
  markOpened,
  markPassed,
  replaceProgressForTests,
  resetProgressCacheForTests,
} from "./progress";

describe("progress", () => {
  let store: Map<string, string>;

  beforeEach(() => {
    store = new Map();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
      },
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => true,
    });
    resetProgressCacheForTests();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    resetProgressCacheForTests();
  });

  it("defaults to Not started", () => {
    expect(getStatus("checkout-errors")).toBe("Not started");
  });

  it("tracks In progress and Passed", () => {
    markOpened("checkout-errors");
    expect(getStatus("checkout-errors")).toBe("In progress");
    markPassed("checkout-errors");
    expect(getStatus("checkout-errors")).toBe("Passed");
  });

  it("does not downgrade Passed when markOpened runs", () => {
    markPassed("stalls");
    markOpened("stalls");
    expect(getStatus("stalls")).toBe("Passed");
  });

  it("migrates legacy product-labs resolvedAt entries", () => {
    store.set(
      "baodium.product-labs.v1",
      JSON.stringify({ "checkout-errors": { resolvedAt: 1_700_000_000_000 } }),
    );
    resetProgressCacheForTests();
    expect(getStatus("checkout-errors")).toBe("Passed");
    expect(loadProgress().version).toBe(1);
    expect(store.has("baodium.progress.v1")).toBe(true);
  });

  it("counts statuses for a fixed id list", () => {
    replaceProgressForTests({
      "checkout-errors": "Passed",
      stalls: "In progress",
    });
    const ids = ["checkout-errors", "stalls", "signin"] as const;
    expect(countByStatus(ids, "Passed")).toBe(1);
    expect(countByStatus(ids, "In progress")).toBe(1);
    expect(countByStatus(ids, "Not started")).toBe(1);
  });
});
