import stores from "../assets/demo-stores.json";
export const departments = [...new Set(stores.flatMap((s) => s.products))];
export function locate(
  query: string,
  category: string,
  position?: { lat: number; lon: number },
) {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean);
  const rad = Math.PI / 180;
  return stores
    .filter((s) => {
      const words = [s.city, s.state, s.code, s.zip, s.area]
        .join(" ")
        .toLowerCase()
        .split(" ");
      return (
        (!category || s.products.includes(category)) &&
        terms.every((term) => words.some((word) => word.startsWith(term)))
      );
    })
    .map((s) => {
      if (!position) return { ...s, miles: null };
      const a =
        Math.sin(((s.lat - position.lat) * rad) / 2) ** 2 +
        Math.cos(position.lat * rad) *
          Math.cos(s.lat * rad) *
          Math.sin(((s.lon - position.lon) * rad) / 2) ** 2;
      return {
        ...s,
        miles: Math.round(7918 * Math.asin(Math.sqrt(Math.min(a, 1)))),
      };
    })
    .sort((a, b) => (a.miles ?? 0) - (b.miles ?? 0));
}
