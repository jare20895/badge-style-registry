import { describe, expect, it } from "vitest";
import badges from "../src/badges.json";
import {
  type BadgeStyle,
  badgeToCssToken,
  filterBadges,
  summarizeRegistry,
  validateBadges
} from "../src/registry";

const registry = badges as BadgeStyle[];

describe("badge registry", () => {
  it("validates the bundled registry fixture", () => {
    expect(validateBadges(registry)).toEqual([]);
  });

  it("summarizes status and category counts", () => {
    expect(summarizeRegistry(registry)).toEqual({
      total: 4,
      approved: 3,
      deprecated: 1,
      draft: 0,
      categories: {
        marketing: 1,
        compliance: 1,
        feature: 1,
        system: 1
      }
    });
  });

  it("filters by query and category", () => {
    expect(filterBadges(registry, "fedramp", "compliance").map((badge) => badge.id)).toEqual([
      "fedramp-ready"
    ]);
    expect(filterBadges(registry, "fedramp", "marketing")).toEqual([]);
  });

  it("reports useful validation errors", () => {
    const invalid: BadgeStyle[] = [
      {
        ...registry[0],
        id: "Bad Id",
        label: "",
        foreground: "green",
        do: []
      },
      {
        ...registry[1],
        id: "Bad Id"
      }
    ];

    expect(validateBadges(invalid)).toEqual([
      "badges[0].id must be lowercase kebab-case",
      "badges[0].label is required",
      "badges[0].foreground must be a six-digit hex color",
      "badges[0] must include at least one do and one don't guideline",
      "badges[1].id must be lowercase kebab-case",
      "badges[1].id duplicates \"Bad Id\""
    ]);
  });

  it("exports badge color tokens", () => {
    expect(badgeToCssToken(registry[0])).toContain("--badge-fedramp-ready-fg: #123B2A;");
  });
});
