import { test, expect } from "vitest";
import navigation from "../server-api/data/store-navigation.json";
import stories from "../server-api/data/stories.json";
import categories from "../server-api/data/categories.json";
import { companyPage } from "../lib/company";
import { locate } from "../lib/locator";
test("Company links resolve to dedicated content and local feeds", () => {
  for (const link of navigation.footer.find((g) => g.title === "Company")!
    .links) {
    const page = companyPage(link.to);
    expect(page, link.to).toBeDefined();
    expect(
      stories.some((s) => s.path === link.to),
      link.to,
    ).toBe(true);
    if (page?.feed)
      expect(
        stories.some((s) => s.path.startsWith("/blogs/" + page.feed + "/")),
      ).toBe(true);
  }
});
test("Corporate calls to action reference archived pages and catalog entries", () => {
  const paths = new Set([
    ...stories.map((s) => s.path),
    ...categories.map((c) => "/collections/" + c.id),
    "/pages/store-locator",
  ]);
  for (const story of stories) {
    for (const [, , , url] of companyPage(story.path)?.sections ?? []) {
      if (url && /^\/(collections|pages|blogs)\//.test(url))
        expect(paths.has(url), url).toBe(true);
    }
  }
});
test("Locator matches cities, states, leading zeros and product filters", () => {
  expect(locate("San Fr, CA", "")[0].city).toBe("San Francisco");
  expect(locate("02108", "")[0].city).toBe("Boston");
  expect(locate("Texas", "")).toHaveLength(2);
  expect(locate("Dallas", "unknown")).toHaveLength(0);
  expect(locate("Seattle", "Coolers")).toHaveLength(1);
  expect(locate("Atlantis", "")).toHaveLength(0);
});
test("Nearby stores sort by distance without changing default results", () => {
  const nearby = locate("", "", { lat: 47.61, lon: -122.33 });
  expect(nearby[0]).toMatchObject({ city: "Seattle", miles: 0 });
  expect(nearby[1].city).toBe("Portland");
  expect(locate("", "").every((s) => s.miles === null)).toBe(true);
});
