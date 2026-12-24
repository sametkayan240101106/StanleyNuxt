import { test, expect, beforeAll, afterAll } from "vitest";
import { app } from "../server-api/app";
import { once } from "node:events";
import { existsSync } from "node:fs";
import products from "../server-api/data/products.json";
import categories from "../server-api/data/categories.json";
import stories from "../server-api/data/stories.json";
import { useValidation } from "../composables/useValidation";
import type { Result, Product } from "../types";
const server = app.listen(0, "127.0.0.1");
let base = "";
beforeAll(async () => {
  if (!server.listening) await once(server, "listening");
  const a = server.address();
  if (a && typeof a === "object") base = "http://127.0.0.1:" + a.port;
});
afterAll(() => {
  server.close();
});
test("catalog integrity", () => {
  expect(products.length).toBeGreaterThanOrEqual(100);
  expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  expect(new Set(products.map((p) => p.brand)).size).toBeGreaterThanOrEqual(8);
  expect(categories.length).toBeGreaterThanOrEqual(10);
  expect(
    categories
      .flatMap((c) => c.items)
      .every((id) => products.some((p) => p.id === id)),
  ).toBe(true);
  expect(
    products.every(
      (p) =>
        p.gallery.length &&
        p.gallery.every((path) => existsSync("public" + path)),
    ),
  ).toBe(true);
  expect(new Set(stories.map((s) => s.path)).size).toBe(stories.length);
});
test.each(["/products", "/search", "/campaigns/sale"])(
  "filters and pagination %s",
  async (path) => {
    const list = async (page: number): Promise<Result<Product>> =>
      (
        await fetch(base + path + "?max=70&sort=asc&limit=4&page=" + page)
      ).json();
    const a = await list(1),
      b = await list(2);
    expect(a.data.length).toBe(4);
    expect(b.data.length).toBe(4);
    expect(a.data[3].price).toBeLessThanOrEqual(b.data[0].price);
    expect(b.data[3].price).toBeLessThanOrEqual(70);
    expect(a.data.some((p) => b.data.some((q) => q.id === p.id))).toBe(false);
  },
);
test("statuses and detail", async () => {
  for (const route of [
    "/home",
    "/categories",
    "/brands",
    "/banners",
    "/stories",
    "/tiles",
    "/campaigns",
    "/categories/sale",
    "/products/" + products[0].id,
    "/suggest?q=mug",
    "/story?path=/pages/holiday-gift-guide",
  ])
    expect((await fetch(base + route)).status).toBe(200);
  expect((await fetch(base + "/products/no-such")).status).toBe(404);
  expect((await fetch(base + "/search?page=0")).status).toBe(400);
});
test("form validation", () => {
  const v = useValidation();
  expect(v.identity("bad", "short", "login")).toBeTruthy();
  expect(v.identity("valid@example.org", "short", "register")).toBeTruthy();
  expect(v.identity("valid@example.org", "test-only", "login")).toBe("");
  expect(
    v.address({ street: "", name: "", city: "", zip: "999" }),
  ).toBeTruthy();
  expect(v.payment(false, "approve")).toBeTruthy();
  expect(v.payment(true, "approve")).toBe("");
});
test("home campaigns and variant previews refer to local files and catalog products", async () => {
  const response = await fetch(base + "/home");
  const home: import("../types").Home = await response.json();
  const layout = home.layout;
  expect(layout).toBeDefined();
  if (!layout) throw Error("Home layout missing");
  expect(layout.heroes).toHaveLength(3);
  expect(layout.teasers.map((t) => t.items.length)).toEqual([4]);
  expect(layout.feature.items).toHaveLength(4);
  for (const item of [...layout.teasers[0].items, ...layout.feature.items]) {
    const url = new URL(item.to, base);
    expect(products.some((p) => p.id === url.pathname.split("/").pop())).toBe(
      true,
    );
  }
  expect(layout.lifestyle).toHaveLength(2);
  expect(layout.cards).toHaveLength(12);
  expect(layout.services).toHaveLength(3);
  const photos = [
    layout.feature.small,
    layout.feature.wide,
    ...layout.feature.items.map((item) => item.image),
    ...layout.heroes.flatMap((h) => [h.wide, h.small, h.logo].filter(Boolean)),
    ...layout.teasers.flatMap((t) => t.items.map((i) => i.image)),
    ...layout.lifestyle.map((i) => i.image),
    ...layout.services.map((i) => i.image),
    layout.ticker,
    ...layout.cards.flatMap((card) =>
      card.swatches.flatMap((v) => [
        v.image,
        ...(v.swatchImage ? [v.swatchImage] : []),
      ]),
    ),
  ];
  expect(photos.every((path) => existsSync("public" + path))).toBe(true);
  expect(layout.cards.reduce((n, card) => n + card.swatches.length, 0)).toBe(
    159,
  );
  for (const card of layout.cards) {
    const p: Product | undefined = products.find(
      (product) => product.id === card.id,
    );
    expect(p).toBeDefined();
    expect(
      card.swatches.every((v) =>
        p?.variants?.some(
          (color) => color.color === v.color && color.image === v.image,
        ),
      ),
    ).toBe(true);
    expect(new Set(card.swatches.map((v) => v.color)).size).toBe(
      card.swatches.length,
    );
  }
});

test("catalog cards show local variants, archived reviews and unfiltered prices", async () => {
  const data: Product[] = products;
  for (const item of data) {
    expect(item.rating).toBeGreaterThanOrEqual(0);
    expect(item.rating).toBeLessThanOrEqual(5);
    expect(Number.isInteger(item.reviewCount)).toBe(true);
    for (const v of item.variants || []) {
      expect(item.gallery).toContain(v.image);
      expect(item.colors).toContain(v.color);
    }
  }
  const bottle = data.find((p) => p.id === "flowstate-spring-bottle-20-oz");
  expect(bottle?.variants?.[0]).toMatchObject({
    color: "Pale Earth Ripple",
    price: 30,
    badge: "New Arrival",
  });
  expect(bottle?.reviewCount).toBe(492);
  const result: Result<Product> = await (
    await fetch(base + "/products?sort=desc")
  ).json();
  expect(result.total).toBe(data.length);
  expect(result.data[0].price).toBe(Math.max(...data.map((p) => p.price)));
});

test("detail galleries and size targets exist for every product", async () => {
  const details = await import("../server-api/data/product-details.json");
  const ids = new Set(products.map((p) => p.id));
  expect(Object.keys(details.default).length).toBe(ids.size);
  for (const [id, info] of Object.entries(details.default)) {
    expect(ids.has(id)).toBe(true);
    expect(info.copy.length).toBeGreaterThan(0);
    for (const s of info.sizes) expect(ids.has(s.id)).toBe(true);
    for (const src of info.gallery)
      expect(existsSync("public" + src)).toBe(true);
  }
  const detail = await (
    await fetch(base + "/products/adventure-quencher-travel-tumbler-30-oz")
  ).json();
  expect(detail.info.options[0]).toMatchObject({
    color: "Rose Quartz 2.0",
    sku: "100000143461",
  });
  expect(detail.info.sizes).toHaveLength(4);
  expect(detail.related.length).toBeGreaterThan(4);
});
test("collection filters count the entire collection before pagination", async () => {
  const path = base + "/products?category=new-arrivals&limit=2";
  const all: import("../types").CatalogResult = await (
    await fetch(path)
  ).json();
  expect(all.facets.length).toBe(all.total);
  expect(all.total).toBeGreaterThan(2);
  const filtered: import("../types").CatalogResult = await (
    await fetch(path + "&kind=Tumblers~Water%20Bottles&color=Black")
  ).json();
  const expected = all.facets.filter(
    (row) =>
      row.kind.some((k) => ["Tumblers", "Water Bottles"].includes(k)) &&
      row.color.includes("Black"),
  );
  expect(filtered.total).toBeGreaterThan(0);
  expect(filtered.total).toBe(expected.length);
  expect(filtered.facets).toEqual(all.facets);
  expect(filtered.data.length).toBe(Math.min(2, expected.length));
});
test("size and price filters use non-overlapping price bands", async () => {
  const result: import("../types").CatalogResult = await (
    await fetch(base + "/search?size=40%20OZ&priceRange=%2425%20-%20%2450")
  ).json();
  expect(result.total).toBeGreaterThan(0);
  expect(
    result.data.every(
      (p) => p.price > 25 && p.price <= 50 && /40 OZ/i.test(p.title),
    ),
  ).toBe(true);
});
test("gift guide links each hue to 15 distinct local product variants", async () => {
  const { default: hues } = await import("../assets/guide-hues.json");
  expect(hues).toHaveLength(9);
  for (const { items } of hues) {
    expect(items).toHaveLength(15);
    expect(new Set(items.map((item) => item.id + item.color)).size).toBe(15);
    for (const item of items) {
      const product: Product | undefined = products.find(
        (p) => p.id === item.id,
      );
      const variant = product?.variants?.find((v) => v.color === item.color);
      expect(variant?.image).toBe(item.image);
      expect(variant?.price ?? product?.price).toBe(item.price);
      expect(existsSync("public" + item.image)).toBe(true);
    }
  }
});
test("every collection has products and curated variants resolve locally", async () => {
  const restored = categories.filter((c) => c.showcase);
  expect(restored).toHaveLength(14);
  expect(categories.every((c) => c.items.length > 0)).toBe(true);
  for (const c of restored) {
    const response = await fetch(
      base + "/products?category=" + c.id + "&limit=100",
    );
    expect(response.status).toBe(200);
    const result: import("../types").CatalogResult = await response.json();
    expect(result.data.map((p) => p.id)).toEqual(c.items);
    expect(result.collection?.title).toBe(c.title);
    if (result.collection?.image)
      expect(existsSync("public" + result.collection.image)).toBe(true);
    const colors: Record<string, string | undefined> = c.showcase!.colors;
    for (const p of result.data) {
      const v = p.variants?.[0];
      if (colors[p.id]) {
        expect(v?.color).toBe(colors[p.id]);
        expect(v?.available).not.toBe(false);
        expect(existsSync("public" + v?.image)).toBe(true);
        expect(p.price).toBe(v?.price ?? p.price);
      }
      if (["deal-of-the-day", "special-offers-promotions"].includes(c.id))
        expect(v?.compareAt).toBeGreaterThan(p.price);
    }
  }
});
