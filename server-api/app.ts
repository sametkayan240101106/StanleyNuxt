import express from "express";
import cors from "cors";
import products from "./data/products.json";
import categories from "./data/categories.json";
import banners from "./data/banners.json";
import tiles from "./data/tiles.json";
import brands from "./data/brands.json";
import stories from "./data/stories.json";
import type { Result, Product } from "../types";
import homeLayout from "./data/home-layout.json";
import sections from "./data/sections.json";
const blocks: Record<string, { targets: string[]; photos: string[] }> =
  sections;
export const app = express();
app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
const find = (id: string) => products.find((p) => p.id === id);
const category = (id: string) => categories.find((c) => c.id === id);
const matches = (p: Product, q: string) =>
  [p.title, p.brand, p.id]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
app.get(["/products", "/search", "/campaigns/sale"], (req, res) => {
  const {
    q = "",
    sort = "",
    brand = "",
    category: cat = "",
    page = "1",
    limit = "12",
    max = "500",
  } = req.query;
  if (
    ![q, sort, brand, cat, page, limit, max].every(
      (v) => typeof v === "string",
    ) ||
    ![page, limit, max].every(
      (v) => Number.isSafeInteger(Number(v)) && Number(v) > 0,
    ) ||
    Number(limit) > 100
  ) {
    res.status(400).json({ error: "Invalid filters" });
    return;
  }
  const key = req.path === "/campaigns/sale" ? "sale" : String(cat);
  const shelf = category(key);
  if (key && !shelf) {
    res.status(404).json({ error: "Unknown collection" });
    return;
  }
  let list = products.filter(
    (p) =>
      (!shelf || shelf.items.includes(p.id)) &&
      (!brand || brand === p.brand) &&
      matches(p, String(q)) &&
      p.price <= Number(max),
  );
  if (sort === "asc" || sort === "desc")
    list.sort((a, b) => (a.price - b.price) * (sort === "asc" ? 1 : -1));
  const start = (Number(page) - 1) * Number(limit);
  const result: Result<Product> = {
    total: list.length,
    data: list.slice(start, start + Number(limit)),
  };
  res.json(result);
});
app.get("/products/:id", (req, res) => {
  const product = find(req.params.id);
  if (!product) {
    res.status(404).json({ error: "Unknown item" });
    return;
  }
  res.json({
    product,
    related: products
      .filter((p) => p.brand === product.brand && p.id !== product.id)
      .slice(0, 4),
  });
});
app.get("/suggest", (req, res) =>
  res.json(
    products.filter((p) => matches(p, String(req.query.q || ""))).slice(0, 5),
  ),
);
app.get("/categories/:id", (req, res, next) => {
  let c = category(req.params.id);
  if (c) res.json(c);
  else next();
});
app.get("/story", (req, res, next) => {
  let s = stories.find((s) => s.path === req.query.path);
  if (s) {
    const { targets, photos } = blocks[s.path] || { targets: [], photos: [] };
    const picks = targets.flatMap((path) => {
      const product = path.startsWith("/products/") && find(path.slice(10));
      return product ? [product] : [];
    });
    const links = targets
      .filter((path) => !path.startsWith("/products/"))
      .map((path) => ({
        path,
        title:
          stories.find((t) => t.path === path)?.title ||
          category(path.slice(13))?.title ||
          path,
      }));
    res.json({ ...s, images: photos.length ? photos : s.images, picks, links });
  } else next();
});
for (const [key, value] of Object.entries({
  categories,
  brands,
  banners,
  stories,
  tiles,
  campaigns: categories.filter((c) => /sale|holiday/.test(c.id)),
  home: {
    layout: homeLayout,
    gifts: products
      .filter(
        (p) =>
          p.price < 50 &&
          "variants" in p &&
          !/straws|boot|cover|lid/.test(p.id),
      )
      .slice(0, 16),
    banners,
    tiles,
    picks: products
      .filter(
        (p) =>
          p.id.includes("tumbler") &&
          "variants" in p &&
          !/straws|boot|cover|lid/.test(p.id),
      )
      .slice(0, 16),
  },
}))
  app.get("/" + key, (_, res) => res.json(value));
app.use((_, res) => res.status(404).json({ error: "Not found" }));
