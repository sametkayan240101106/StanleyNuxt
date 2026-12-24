import type { Line } from "../types";
import { lineKey } from "./personalization";
export function readGuest<T extends { id: string }>(raw: string | null): T[] {
  try {
    const data = JSON.parse(raw ?? "[]");
    return Array.isArray(data)
      ? data.filter((item) => typeof item?.id === "string")
      : [];
  } catch {
    return [];
  }
}
export function mergeGuest<T extends { id: string }>(
  lines: Line[],
  favorites: T[],
  guestLines: Line[],
  guestFavorites: T[],
) {
  for (const line of guestLines) {
    if (!Number.isSafeInteger(line.quantity) || line.quantity <= 0) continue;
    const match = lines.find((row) => lineKey(row) === lineKey(line));
    if (match) match.quantity += line.quantity;
    else lines.push({ ...line });
  }
  const ids = new Set(favorites.map((p) => p.id));
  for (const item of guestFavorites)
    if (!ids.has(item.id)) {
      favorites.push(item);
      ids.add(item.id);
    }
}
