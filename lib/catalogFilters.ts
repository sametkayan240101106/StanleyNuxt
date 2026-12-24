import type { CatalogFilters, FilterKey } from "../types";

export const groups: { key: FilterKey; title: string }[] = [
  { key: "kind", title: "Product Type" },
  { key: "size", title: "Size" },
  { key: "color", title: "Color" },
  { key: "priceRange", title: "Price range" },
];

export const swatches: Record<string, string> = {
  Black: "#000",
  Pink: "#ffc0cb",
  White: "#fff",
  Brown: "#99582f",
  Multi:
    "linear-gradient(90deg,#056aaa,#148634,#d63d59,#ffe27a,#f498b6,#322564,#fff,#111)",
  Red: "#f42121",
  Green: "#08a840",
  Blue: "#005bc7",
  Purple: "#a44ccc",
  Grey: "#808080",
  Orange: "#ff8521",
  Yellow: "#ffdf32",
};

export function parseFilters(query: Record<string, unknown>): CatalogFilters {
  function read(key: FilterKey) {
    return typeof query[key] === "string"
      ? query[key].split("~").filter(Boolean)
      : [];
  }
  return {
    kind: read("kind"),
    size: read("size"),
    color: read("color"),
    priceRange: read("priceRange"),
  };
}

export function matchesFilters(
  row: CatalogFilters,
  selected: CatalogFilters,
  skip?: FilterKey,
) {
  return groups.every(
    ({ key }) =>
      key === skip ||
      !selected[key].length ||
      selected[key].some((v) => row[key].includes(v)),
  );
}

export function choices(
  rows: CatalogFilters[],
  selected: CatalogFilters,
  key: FilterKey,
) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const matches = matchesFilters(row, selected, key);
    for (const label of row[key])
      counts.set(label, (counts.get(label) ?? 0) + Number(matches));
  }
  for (const label of selected[key])
    if (!counts.has(label)) counts.set(label, 0);
  return Array.from(counts, ([label, count]) => ({ label, count })).sort(
    (a, b) =>
      key === "priceRange"
        ? parseFloat(a.label.slice(1)) - parseFloat(b.label.slice(1))
        : b.count - a.count || a.label.localeCompare(b.label, "en"),
  );
}
