import details from "./data/product-details.json";
import type { ProductInfo } from "../types";
const productDetails: Record<string, ProductInfo> = details;
import express from "express";
import cors from "cors";
import products from "./data/products.json";
import categories from "./data/categories.json";
import banners from "./data/banners.json";
import tiles from "./data/tiles.json";
import brands from "./data/brands.json";
import stories from "./data/stories.json";
import type { CatalogResult, Product, Category } from "../types";
import { matchesFilters, parseFilters } from "../lib/catalogFilters";
import { facetRow } from "./facets";
const facetsById = new Map(
  products.map((p) => [
    p.id,
    facetRow(p, productDetails[p.id]?.crumbs.at(-1)?.title),
  ]),
);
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
    max = String(Number.MAX_SAFE_INTEGER),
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
  const shelf: Category | undefined = category(key);
  if (key && !shelf) {
    res.status(404).json({ error: "Unknown collection" });
    return;
  }
  const feature = shelf?.showcase;
  // Apply the collection's featured color without changing the shared product.
  const source: Product[] =
    shelf && feature
      ? shelf.items.flatMap((id) => {
          const p: Product | undefined = find(id);
          if (!p) return [];
          const color = feature.colors[id];
          const v = p.variants?.find((item) => item.color === color);
          if (!v) return [p];
          return [
            {
              ...p,
              price: v.price ?? p.price,
              variants: [v, ...(p.variants || []).filter((item) => item !== v)],
              colors: [v.color, ...p.colors.filter((c) => c !== v.color)],
              gallery: [v.image, ...p.gallery.filter((src) => src !== v.image)],
            },
          ];
        })
      : products;
  let list = source.filter(
    (p) =>
      (!shelf || shelf.items.includes(p.id)) &&
      (!brand || brand === p.brand) &&
      matches(p, String(q)) &&
      p.price <= Number(max),
  );
  if (sort === "asc" || sort === "desc")
    list.sort((a, b) => (a.price - b.price) * (sort === "asc" ? 1 : -1));
  const start = (Number(page) - 1) * Number(limit);
  const facets = list.map((p) =>
    feature?.colors[p.id]
      ? facetRow(
          { ...p, colors: [p.colors[0]] },
          productDetails[p.id]?.crumbs.at(-1)?.title,
        )
      : facetsById.get(p.id)!,
  );
  const selected = parseFilters(req.query);
  list = list.filter((_, i) => matchesFilters(facets[i], selected));
  const result: CatalogResult = {
    ...(feature && shelf
      ? {
          collection: {
            title: shelf.title,
            image: feature.image,
            note: feature.note,
            similar: feature.similar,
          },
        }
      : {}),
    facets,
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
  const info = productDetails[product.id];
  const starIds = [
    "quencher-protour-flipstraw-tumbler",
    "the-stay-hot-camp-mug-24-oz",
    "classic-legendary-bottle-1-5-qt",
    "adventure-quencher-travel-tumbler-40-oz",
  ];
  const stars = products
    .filter((p) => p.id !== product.id && starIds.includes(p.id))
    .sort((a, b) => starIds.indexOf(a.id) - starIds.indexOf(b.id))
    .slice(0, 3);
  const family = product.title.split(" | ")[0];
  const shelf = category(info.crumbs.at(-1)?.id || "");
  const suggested =
    product.id === "adventure-quencher-travel-tumbler-30-oz"
      ? [
          "adventure-quencher-travel-tumbler-40-oz",
          "quencher-h2-0-flowstate-tumbler-30-oz-0-88-l-bts",
          ...info.sizes.map((s) => s.id),
        ]
      : info.sizes.map((s) => s.id);
  const score = (p: Product) =>
    suggested.includes(p.id)
      ? suggested.indexOf(p.id)
      : p.title.split(" | ")[0] === family
        ? 10
        : shelf?.items.includes(p.id)
          ? 20
          : p.brand === product.brand
            ? 30
            : 40;
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => score(a) - score(b))
    .slice(0, 10);
  res.json({ product, info, related, stars });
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
