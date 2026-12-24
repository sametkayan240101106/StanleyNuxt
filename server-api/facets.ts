import type { CatalogFilters, Product } from "../types";

const kinds: [RegExp, string][] = [
  [/key ?chain|ornament/i, "Keychain/Ornament"],
  [
    /\b(lids?|straws?|toppers?)\b(?!.*(?:tumbler|bottle|jug|mug|cup))/i,
    "Accessories",
  ],
  [/holder|carry-all|boot\b|sticker|sling/i, "Accessories"],
  [/backpack/i, "Backpacks"],
  [/tote/i, "Totes"],
  [/lunch box/i, "Lunch Boxes"],
  [/soft cooler|cooler bag/i, "Soft Coolers"],
  [/cooler/i, "Coolers"],
  [/jug/i, "Water Jugs"],
  [/mug/i, "Mugs"],
  [/cocktail|flask|pint|shot glass|wine|barware|stein/i, "Barware"],
  [/tumbler|quencher/i, "Tumblers"],
  [/bottle/i, "Water Bottles"],
  [/cup/i, "Cups"],
  [/food jar/i, "Food Jars"],
  [/bag/i, "Bags"],
];
const colors: [RegExp, string][] = [
  [
    /multi|farm rio|spiral|gradient|wildflower|plaid|stripe|polka|calacatta|team |artist series/i,
    "Multi",
  ],
  [/black|carbon|onyx/i, "Black"],
  [/grey|gray|ash\b|steel|silver|stone|bedrock|metallic/i, "Grey"],
  [/cherry|chili|red\b|ruby|rouge|bordeaux|popsicle|beetroot/i, "Red"],
  [/pink|rose|blossom|peony|pale earth|berry|peach|coral/i, "Pink"],
  [/cream|white|salt|chalk|frost|snow|glazed donut/i, "White"],
  [/blue|navy|cobalt|twilight|tide|mist|dew drop|splash/i, "Blue"],
  [
    /green|pine|sage|juniper|moss|teal|sea|pistachio|meadow|chartreuse/i,
    "Green",
  ],
  [/purple|lilac|fig\b|orchid|lavender|wisteria|violet/i, "Purple"],
  [/yellow|dijon|marigold|daffodil|gold/i, "Yellow"],
  [/orange|sherbet/i, "Orange"],
  [
    /brown|toast|sahara|mocha|taupe|moab|coffee|cashmere|champagne|tan\b/i,
    "Brown",
  ],
];
function priceRange(price: number) {
  const breaks = [0, 10, 25, 50, 75, 100, 150, 200, 250, 300];
  const i = breaks.findIndex((end) => price <= end && end > 0);
  return i < 0 ? "$300+" : "$" + breaks[i - 1] + " - $" + breaks[i];
}
export function facetRow(p: Product, category?: string): CatalogFilters {
  const size = p.title.match(
    /\d+(?:\.\d+)?\s*(?:OZ|QT|L|GAL|ML|G)\b(?:\s*(?:&|\/)\s*\d+(?:\.\d+)?\s*(?:OZ|QT|L|GAL|ML|G)\b| Smooth)?/i,
  )?.[0];
  const names = p.colors.filter((name) => !/^default/i.test(name));
  return {
    kind: [
      kinds.find(([pattern]) => pattern.test(p.title))?.[1] ||
        category ||
        "Accessories",
    ],
    size: [size?.toUpperCase().replace("SMOOTH", "Smooth") || "One Size"],
    color: [
      ...new Set(
        names.map(
          (name) =>
            colors.find(([pattern]) => pattern.test(name))?.[1] || "Multi",
        ),
      ),
    ],
    priceRange: [priceRange(p.price)],
  };
}
