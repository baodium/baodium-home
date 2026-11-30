import { describe, expect, it } from "vitest";
import { incidents } from "../../content/registry";
import {
  filterIncidents,
  labsFiltersToSearchParams,
  parseLabsFilters,
} from "./labs-filters";
import type { ProgressStatus } from "./progress";

describe("labs-filters", () => {
  it("parses known query params and ignores unknown values", () => {
    const filters = parseLabsFilters(
      new URLSearchParams(
        "product=larder&skill=Programming&difficulty=Beginner&status=Not%20started&bogus=1",
      ),
    );
    expect(filters).toEqual({
      product: "larder",
      skill: "Programming",
      difficulty: "Beginner",
      status: "Not started",
    });
    expect(parseLabsFilters(new URLSearchParams("product=nope")).product).toBeNull();
  });

  it("round-trips filters to search params", () => {
    const params = labsFiltersToSearchParams({
      product: "porch",
      skill: null,
      difficulty: "Advanced",
      status: "Passed",
    });
    expect(params.get("product")).toBe("porch");
    expect(params.get("skill")).toBeNull();
    expect(params.get("difficulty")).toBe("Advanced");
    expect(params.get("status")).toBe("Passed");
  });

  it("filters incidents by product against the registry", () => {
    const statusOf = (): ProgressStatus => "Not started";
    const larder = filterIncidents(
      incidents,
      { product: "larder", skill: null, difficulty: null, status: null },
      statusOf,
    );
    expect(larder.length).toBe(
      incidents.filter((i) => i.product === "larder").length,
    );
    expect(larder.every((i) => i.product === "larder")).toBe(true);
  });
});
