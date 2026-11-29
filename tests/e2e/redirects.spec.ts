import { expect, test } from "@playwright/test";
import {
  APEX_ORIGIN,
  LABS_HOST,
  WWW_HOST,
  apexLocation,
  mapLabsHostPath,
  mapLegacyPath,
} from "../../src/lib/redirects";
import { AUDIT_PUBLIC_PATHS } from "../fixtures/audit-routes";

const PERMANENT = new Set([301, 308]);

function normalizeLocation(location: string | null, base: string): string {
  if (!location) return "";
  const absolute = new URL(location, base);
  let path = absolute.pathname;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return `${absolute.origin}${path === "" ? "/" : path}`;
}

const apexRenames: Array<{ from: string; to: string }> = [];
for (const path of AUDIT_PUBLIC_PATHS) {
  const to = mapLegacyPath(path);
  if (to) apexRenames.push({ from: path, to });
}

const newDestinations = [
  ...new Set<string>([
    "/labs",
    "/book",
    "/labs/book",
    "/labs/lessons",
    "/labs/exercises",
    "/labs/local",
    ...apexRenames.map((row) => row.to),
  ]),
];

test.describe("apex path renames (audit old URLs)", () => {
  for (const { from, to } of apexRenames) {
    test(`${from} → ${to}`, async ({ request }) => {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(PERMANENT.has(res.status()), `${from} status ${res.status()}`).toBe(
        true,
      );
      const location = normalizeLocation(
        res.headers()["location"] ?? null,
        APEX_ORIGIN,
      );
      const gotPath = new URL(location).pathname;
      expect(gotPath).toBe(to);
    });
  }
});

test.describe("labs.baodium.com host redirects", () => {
  for (const path of AUDIT_PUBLIC_PATHS) {
    const mapped = mapLabsHostPath(path);
    test(`labs host ${path} → ${mapped}`, async ({ request, baseURL }) => {
      const origin = baseURL ?? "http://127.0.0.1:3000";
      const res = await request.get(new URL(path, origin).toString(), {
        maxRedirects: 0,
        headers: {
          Host: LABS_HOST,
          "x-forwarded-host": LABS_HOST,
        },
      });
      expect(PERMANENT.has(res.status()), `${path} status ${res.status()}`).toBe(
        true,
      );
      const location = normalizeLocation(
        res.headers()["location"] ?? null,
        APEX_ORIGIN,
      );
      expect(location).toBe(apexLocation(mapped));
    });
  }
});

test.describe("www → apex host", () => {
  test("www root redirects to apex", async ({ request, baseURL }) => {
    const origin = baseURL ?? "http://127.0.0.1:3000";
    const res = await request.get(origin + "/", {
      maxRedirects: 0,
      headers: {
        Host: WWW_HOST,
        "x-forwarded-host": WWW_HOST,
      },
    });
    expect(PERMANENT.has(res.status())).toBe(true);
    const location = normalizeLocation(
      res.headers()["location"] ?? null,
      APEX_ORIGIN,
    );
    expect(location).toBe(`${APEX_ORIGIN}/`);
  });
});

test.describe("new destinations smoke 200", () => {
  const smoke = [
    ...newDestinations.filter(
      (path) =>
        !path.includes("/labs/exercises/") &&
        !path.includes("/labs/incidents/") &&
        !path.includes("/book/") &&
        !path.includes("/labs/book/") &&
        !path.includes("/labs/lessons/"),
    ),
    "/book/chapter-1",
    "/labs/book/chapter-1",
    "/labs/lessons/alert",
    "/labs/exercises/status-counts",
    "/labs/incidents/larder/checkout-errors",
    "/labs/incidents/northlight/stalls",
    "/labs/incidents/porch/slow-posts",
  ];

  for (const path of smoke) {
    test(`${path} returns 200`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    });
  }
});
