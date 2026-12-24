import type { Line, Personalization, Detail } from "../types";
export const fonts: Record<Personalization["font"], string> = {
  Classic: "Arial, sans-serif",
  Bold: "Impact, 'Arial Black', sans-serif",
  Serif: "Georgia, serif",
  Script: "'Segoe Script', 'Brush Script MT', cursive",
};
export const inks: Record<Personalization["ink"], string> = {
  Graphite: "#242426",
  Silver: "#a9acaf",
  Gold: "#bd9346",
  White: "#fff",
  Berry: "#832341",
};
export function lineKey({
  id,
  color,
  design: d,
}: Pick<Line, "id" | "color" | "design">) {
  return JSON.stringify([
    id,
    color,
    d && [d.text, d.font, d.ink, d.vertical, d.x, d.y],
  ]);
}
export function designLabel(d: Personalization) {
  return (
    "“" +
    d.text +
    "” · " +
    d.font +
    " · " +
    d.ink +
    " · " +
    (d.vertical ? "Vertical" : "Horizontal")
  );
}
export function designChoices(
  { product, info }: Detail,
  inCollection: boolean,
) {
  return (product.variants || []).filter((v) => {
    const option = info.options.find((o) => o.color === v.color);
    return (
      (inCollection || option?.custom) &&
      option?.stock !== false &&
      v.available !== false
    );
  });
}
