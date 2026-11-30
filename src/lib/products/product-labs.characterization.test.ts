/**
 * Characterization of product lab engines.
 * Ported from scripts/verify-product-labs.ts — no engine semantics changed.
 * Shape: fixed seed (constructor)  to  broken window  to  unhealthy  to  known fix  to  healthy.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { at, defined } from "../strict";
import {
  ABR_FIX,
  CHARGE_FIX,
  PAGINATE_FIX,
  PRICING_FIX,
  PROGRESS_FIX,
  PROGRESS_HALF_FIXES,
  RESERVE_FIX,
} from "../../../e2e/fixtures/product-fixes";
import {
  ABR_TESTS,
  ABR_V380,
  PROGRESS_TESTS,
  PROGRESS_V740,
} from "./northlight-code";
import {
  CHARGE_TESTS,
  CHARGE_V158,
  PRICING_TESTS,
  PRICING_V142,
  RESERVE_TESTS,
  RESERVE_V151,
} from "./larder-code";
import { PAGINATE_TESTS, PAGINATE_V31 } from "./porch-code";
import {
  LarderRuntime,
  LARDER_INCIDENTS,
  RUTH_CART,
  TEST_CARD,
} from "./larder";
import {
  cacheKey,
  NorthlightRuntime,
  NORTHLIGHT_INCIDENTS,
  type PlaybackSession,
  type CacheRule,
} from "./northlight";
import { NorthlightResumeRuntime } from "./northlight-resume";
import { PorchRuntime, PORCH_INCIDENTS, POSTS, ROSA_POST } from "./porch";
import type { IncidentDef } from "./types";
import type { LabRuntime } from "./runtime";

type Row = { title: string; passed: boolean; detail: string };
const workerSource = readFileSync(
  new URL("../../../public/workers/product-checks.js", import.meta.url),
  "utf8",
);

function runWorker(
  source: string,
  exportNames: string[],
  testSource: string,
): { compileError?: string; results: Row[] } {
  let reply: { compileError?: string; results: Row[] } | undefined;
  const self: {
    onmessage?: (event: { data: unknown }) => void;
    postMessage: (data: never) => void;
  } = {
    postMessage: (data) => {
      reply = data;
    },
  };
  new Function("self", workerSource)(self);
  self.onmessage!({ data: { source, exportNames, testSource } });
  return reply!;
}

/** Advance simulated time by `seconds` (250 ms ticks, same as verify script). */
function run(runtime: LabRuntime, seconds: number) {
  for (let i = 0; i < seconds * 4; i++) runtime.advance(250);
}

const byId = (incidents: IncidentDef[], id: string) =>
  defined(incidents.find((incident) => incident.id === id), id);
const status = (runtime: LabRuntime) =>
  runtime
    .checks()
    .map((check) => `${check.done ? "ok" : "no"} ${check.detail}`)
    .join(" | ");
const check = (runtime: LabRuntime, id: string) =>
  defined(runtime.checks().find((item) => item.id === id), id);
const recent = (
  runtime: LabRuntime,
  chart: string,
  series = 0,
  count = 3,
) => {
  const points = at(
    defined(runtime.charts().find((item) => item.id === chart), chart).series,
    series,
  )
    .points.filter((point) => point.v !== null)
    .slice(-count);
  return (
    points.reduce((sum, point) => sum + defined(point.v), 0) / Math.max(1, points.length)
  );
};
const chartSeries = (runtime: LabRuntime, chartIndex = 0, seriesIndex = 0) =>
  at(at(runtime.charts(), chartIndex).series, seriesIndex);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe("shipped code vs known fixes (worker)", () => {
  const PRICING_HALF_FIX = PRICING_V142.replace("Math.floor(", "Math.round(");

  it("pricing: broken fails, fix passes", () => {
    const before = runWorker(PRICING_V142, ["orderTotalCents"], PRICING_TESTS);
    expect(before.compileError).toBeUndefined();
    expect(before.results.some((row) => !row.passed)).toBe(true);
    const half = runWorker(PRICING_HALF_FIX, ["orderTotalCents"], PRICING_TESTS);
    expect(half.results.some((row) => !row.passed)).toBe(true);
    const after = runWorker(PRICING_FIX, ["orderTotalCents"], PRICING_TESTS);
    expect(after.compileError).toBeUndefined();
    expect(after.results.every((row) => row.passed)).toBe(true);
  });

  it("reserve: broken fails, fix passes", () => {
    const before = runWorker(RESERVE_V151, ["reserveStock"], RESERVE_TESTS);
    expect(before.results.some((row) => !row.passed)).toBe(true);
    const after = runWorker(RESERVE_FIX, ["reserveStock"], RESERVE_TESTS);
    expect(after.results.every((row) => row.passed)).toBe(true);
  });

  it("abr: broken fails, fix passes", () => {
    const before = runWorker(ABR_V380, ["chooseRendition"], ABR_TESTS);
    expect(before.results.some((row) => !row.passed)).toBe(true);
    const after = runWorker(ABR_FIX, ["chooseRendition"], ABR_TESTS);
    expect(after.results.every((row) => row.passed)).toBe(true);
  });

  it("paginate: broken fails, fix passes", () => {
    const before = runWorker(PAGINATE_V31, ["feedPage"], PAGINATE_TESTS);
    expect(before.results.some((row) => !row.passed)).toBe(true);
    const after = runWorker(PAGINATE_FIX, ["feedPage"], PAGINATE_TESTS);
    expect(after.results.every((row) => row.passed)).toBe(true);
  });

  it("progress: broken fails, fix passes; half-fixes still fail", () => {
    const before = runWorker(PROGRESS_V740, ["readProgress"], PROGRESS_TESTS);
    expect(before.results.some((row) => !row.passed)).toBe(true);
    for (const half of [
      PROGRESS_HALF_FIXES.primary,
      PROGRESS_HALF_FIXES.fallback,
    ]) {
      const partial = runWorker(half, ["readProgress"], PROGRESS_TESTS);
      expect(partial.results.some((row) => !row.passed)).toBe(true);
    }
    const after = runWorker(PROGRESS_FIX, ["readProgress"], PROGRESS_TESTS);
    expect(after.results.every((row) => row.passed)).toBe(true);
  });

  it("charge: broken fails, fix passes; half-fixes still fail", () => {
    const CHARGE_NO_RETRY = CHARGE_FIX.replace(
      "const ATTEMPTS = 2;",
      "const ATTEMPTS = 1;",
    );
    const CHARGE_KEY_PER_CALL = CHARGE_FIX.replace(
      '"checkout-" + checkout.id',
      "processor.newIdempotencyKey()",
    );
    const CHARGE_KEY_PER_CARD = CHARGE_FIX.replace(
      '"checkout-" + checkout.id',
      '"card-" + checkout.card',
    );
    const before = runWorker(CHARGE_V158, ["chargeCheckout"], CHARGE_TESTS);
    expect(before.results.some((row) => !row.passed)).toBe(true);
    for (const half of [
      CHARGE_NO_RETRY,
      CHARGE_KEY_PER_CALL,
      CHARGE_KEY_PER_CARD,
    ]) {
      const partial = runWorker(half, ["chargeCheckout"], CHARGE_TESTS);
      expect(partial.results.some((row) => !row.passed)).toBe(true);
    }
    const after = runWorker(CHARGE_FIX, ["chargeCheckout"], CHARGE_TESTS);
    expect(after.results.every((row) => row.passed)).toBe(true);
  });
});

describe("Larder: checkout-errors", () => {
  it("60s broken is unhealthy; PRICING_FIX then 60s resolves", () => {
    const lab = new LarderRuntime(at(LARDER_INCIDENTS, 0)).boot();
    run(lab, 60);
    const success = chartSeries(lab).points.filter((p) => p.v !== null);
    const late = success.slice(-20).map((p) => p.v!);
    expect(mean(late)).toBeLessThan(93);
    const maya = lab.placeOrder(
      [
        { sku: "olive-oil", quantity: 1 },
        { sku: "sea-salt", quantity: 1 },
      ],
      "",
    );
    expect(maya.ok).toBe(false);
    expect(maya.code).toBe("amount_mismatch");
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.ship(PRICING_FIX, "Price in integer cents");
    run(lab, 5);
    const again = lab.placeOrder(
      [
        { sku: "olive-oil", quantity: 1 },
        { sku: "sea-salt", quantity: 1 },
      ],
      "",
    );
    expect(again.ok).toBe(true);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
    expect(lab.resolvedAt).toBeTruthy();
  });
});

describe("Larder: slow-checkout", () => {
  it("60s broken is unhealthy; RESERVE_FIX then 60s resolves", () => {
    const lab = new LarderRuntime(at(LARDER_INCIDENTS, 1)).boot();
    run(lab, 60);
    const p95 = chartSeries(lab)
      .points.filter((p) => p.v !== null)
      .map((p) => defined(p.v));
    expect(p95[p95.length - 2]).toBeGreaterThan(1400);
    const big = [
      "olive-oil",
      "sea-salt",
      "honey",
      "rigatoni",
      "coffee",
      "sardines",
    ].map((sku) => ({ sku, quantity: 1 }));
    const slow = lab.placeOrder(big, "");
    expect(slow.ok && slow.ms > 1400).toBe(true);
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.ship(RESERVE_FIX, "Reserve with reserveMany");
    run(lab, 2);
    const order = lab.placeOrder(big, "");
    expect(order.ms).toBeLessThan(1000);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
  });
});

describe("Larder: double-charge", () => {
  it("60s broken is unhealthy; CHARGE_FIX + refunds then 60s resolves", () => {
    const incident = byId(LARDER_INCIDENTS, "double-charge");
    const lab = new LarderRuntime(incident).boot();
    run(lab, 60);
    const broken = lab.placeOrder(RUTH_CART, "", TEST_CARD);
    expect(!broken.ok && broken.chargeIds.length === 2).toBe(true);
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.ship(CHARGE_FIX, "Reuse one idempotency key per checkout");
    const fixed = lab.placeOrder(RUTH_CART, "", TEST_CARD);
    expect(fixed.ok && fixed.chargeIds.length === 1).toBe(true);
    run(lab, 5);
    lab.refundExtras();
    run(lab, 5);
    lab.refundExtras();
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
    expect(lab.resolvedAt).toBeTruthy();
  });
});

function watch(
  lab: NorthlightRuntime,
  network: "broadband" | "fiber",
  bps: number,
  metro: "Chicago" | "Frankfurt",
  seconds: number,
) {
  const session = lab.session(
    () => bps,
    () => metro,
    () => undefined,
  );
  for (let i = 0; i < seconds * 10; i++) {
    session.step(100);
    if (i % 2 === 0) lab.advance(200);
    lab.reportMine(session, network, metro);
  }
  return session as PlaybackSession;
}

describe("Northlight: stalls", () => {
  it("60s broken is unhealthy; ABR_FIX then 60s resolves", () => {
    const lab = new NorthlightRuntime(at(NORTHLIGHT_INCIDENTS, 0)).boot();
    run(lab, 60);
    const ratio = chartSeries(lab)
      .points.filter((p) => p.v !== null)
      .map((p) => defined(p.v));
    expect(mean(ratio.slice(-20))).toBeGreaterThan(3);
    const before = watch(lab, "broadband", 4_200_000, "Chicago", 30);
    expect(before.stalls >= 2 && before.renditionAt().id === "1080p").toBe(true);
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.ship(ABR_FIX, "Compare in one unit");
    const after = watch(lab, "broadband", 4_200_000, "Chicago", 30);
    expect(after.stalls === 0 && after.renditionAt().id === "720p").toBe(true);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
  });
});

describe("Northlight: frankfurt", () => {
  it("60s broken is unhealthy; drain fra-2 then 60s resolves", () => {
    const lab = new NorthlightRuntime(at(NORTHLIGHT_INCIDENTS, 1)).boot();
    run(lab, 60);
    const byEdge = at(lab.charts(), 0).series;
    const tail = (label: string) => {
      const points = byEdge
        .find((s) => s.label === label)!
        .points.filter((p) => p.v !== null)
        .slice(-20)
        .map((p) => p.v!);
      return points.reduce((a, b) => a + b, 0) / Math.max(1, points.length);
    };
    expect(tail("fra-2")).toBeGreaterThan(3);
    expect(tail("fra-1")).toBeLessThan(1);
    const before = watch(lab, "fiber", 25_000_000, "Frankfurt", 30);
    expect(before.stalls).toBeGreaterThanOrEqual(1);
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.drain("fra-2", true);
    const after = watch(lab, "fiber", 25_000_000, "Frankfurt", 25);
    expect(after.stalls === 0 && after.renditionAt().id === "1080p").toBe(true);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
  });
});

describe("Northlight: cache-key", () => {
  it("broken is unhealthy; scoping live rule resolves", () => {
    const incident = byId(NORTHLIGHT_INCIDENTS, "cache-key");
    const vod: CacheRule = { path: "/vod/*", key: "path", ttl: 604_800 };
    const all: CacheRule = { path: "/*", key: "path", ttl: 3600 };
    const play = (lab: NorthlightRuntime, report: boolean) => {
      const session = lab.session(
        () => 4_200_000,
        () => "Chicago",
        () => undefined,
        "night-market",
      );
      for (let i = 0; i < 48; i++) {
        session.step(250);
        if (i % 4 === 3) lab.advance(1000);
        if (report) lab.reportMine(session, "broadband", "Chicago");
      }
      return session;
    };

    const broken = new NorthlightRuntime(incident).boot();
    run(broken, 60);
    expect(recent(broken, "hit-ratio")).toBeLessThan(10);
    expect(recent(broken, "origin")).toBeGreaterThan(6);
    expect(recent(broken, "startup")).toBeGreaterThan(2000);
    expect(
      cacheKey(
        broken.rules,
        "/vod/night-market/720p/seg_00041.m4s?sid=4be07a",
      ).key?.includes("sid="),
    ).toBe(true);
    expect(broken.checks().every((c) => c.done)).toBe(false);

    const lab = new NorthlightRuntime(incident).boot();
    lab.deployRules([
      { path: "/live/*", key: "query", ttl: 10 },
      vod,
      all,
    ]);
    run(lab, 75);
    play(lab, true);
    expect(lab.checks().every((c) => c.done)).toBe(true);
    expect(lab.resolvedAt).toBeTruthy();
  });
});

describe("Northlight: resume", () => {
  it("broken is unhealthy; PROGRESS_FIX path resolves", () => {
    const incident = byId(NORTHLIGHT_INCIDENTS, "resume");
    const crossDevice = (lab: NorthlightResumeRuntime) => {
      lab.saveMine("night-market", 600, "laptop");
      run(lab, 10);
      lab.saveMine("night-market", 610, "laptop");
      run(lab, 1);
      return lab.readMine("tv").find((read) => read.titleId === "night-market");
    };

    const broken = new NorthlightResumeRuntime(incident).boot();
    run(broken, 60);
    expect(recent(broken, "stale")).toBeGreaterThan(5);
    const before = crossDevice(broken);
    expect(before?.row === null).toBe(true);
    expect(broken.checks().every((c) => c.done)).toBe(false);

    const lab = new NorthlightResumeRuntime(incident).boot();
    lab.ship(PROGRESS_FIX, "fix");
    run(lab, 45);
    crossDevice(lab);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
    expect(lab.resolvedAt).toBeTruthy();
  });
});

describe("Porch: signin", () => {
  it("60s broken is unhealthy; canary rollback then 60s resolves", () => {
    const lab = new PorchRuntime(at(PORCH_INCIDENTS, 0)).boot();
    run(lab, 60);
    expect(lab.mySignIn().ok).toBe(false);
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.setCanary(0);
    expect(lab.mySignIn().ok).toBe(true);
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
  });
});

describe("Porch: missing-posts", () => {
  it("60s broken is unhealthy; PAGINATE_FIX then 60s resolves", () => {
    const lab = new PorchRuntime(at(PORCH_INCIDENTS, 1)).boot();
    run(lab, 60);
    const scroll = () => {
      const ids: string[] = [];
      let cursor: unknown = null;
      for (let i = 0; i < 10; i++) {
        const page = lab.feedPage(cursor);
        ids.push(...page.items.map((post) => post.id));
        cursor = page.nextCursor;
        if (!cursor) break;
      }
      return ids;
    };
    const before = scroll();
    expect(!before.includes(ROSA_POST) && before.length < POSTS.length).toBe(
      true,
    );
    expect(lab.checks().every((c) => c.done)).toBe(false);

    lab.ship(PAGINATE_FIX, "Tie-break the cursor on id");
    const after = scroll();
    expect(after.length === POSTS.length && after.includes(ROSA_POST)).toBe(
      true,
    );
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
  });
});

describe("Porch: slow-posts", () => {
  it("broken is unhealthy; fan-out threshold 25k resolves", () => {
    const incident = byId(PORCH_INCIDENTS, "slow-posts");
    const broken = new PorchRuntime(incident).boot();
    run(broken, 60);
    expect(recent(broken, "lag")).toBeGreaterThan(300);
    expect(recent(broken, "lag", 1)).toBeLessThan(60);
    expect(broken.checks().every((c) => c.done)).toBe(false);

    const lab = new PorchRuntime(incident).boot();
    lab.setReadThreshold(25_000);
    run(lab, 5);
    lab.post("theo", "Testing delivery from Theo");
    run(lab, 60);
    expect(lab.checks().every((c) => c.done)).toBe(true);
    expect(lab.resolvedAt).toBeTruthy();
    expect(status(lab)).toMatch(/ok /);
    expect(check(lab, "late").done).toBe(true);
  });
});
