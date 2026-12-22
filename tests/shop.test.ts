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
  expect(layout.teasers.map((t) => t.items.length)).toEqual([3, 4]);
  expect(layout.lifestyle).toHaveLength(2);
  expect(layout.cards).toHaveLength(12);
  expect(layout.services).toHaveLength(3);
  const photos = [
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
