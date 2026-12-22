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
