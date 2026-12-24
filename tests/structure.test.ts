import { readdirSync, readFileSync } from "node:fs";
import { test, expect } from "vitest";
import { mergeGuest, readGuest } from "../lib/guest";
test("guest merge keeps different colors and avoids duplicate favorites", () => {
  const line = {
    id: "a",
    quantity: 1,
    title: "cup",
    image: "a.jpg",
    color: "Red",
    price: 10,
  };
  const lines = [{ ...line }],
    favorites = [{ id: "a" }];
  mergeGuest(
    lines,
    favorites,
    [line, { ...line, color: "Pink" }],
    [{ id: "a" }, { id: "b" }],
  );
  expect(lines.map((x) => x.quantity)).toEqual([2, 1]);
  expect(favorites.map((x) => x.id)).toEqual(["a", "b"]);
  expect(readGuest("bad json")).toEqual([]);
  expect(readGuest("[null,{}]")).toEqual([]);
});
test("atomic layers stay independent and meet the component minimums", () => {
  const layers = ["atoms", "molecules", "organisms"].map((dir) =>
    readdirSync("components/" + dir)
      .filter((f) => f.endsWith(".vue"))
      .map((file) => ({
        name: file.slice(0, -4),
        code: readFileSync("components/" + dir + "/" + file, "utf8"),
      })),
  );
  layers.forEach((files, i) => {
    expect(files.length).toBeGreaterThanOrEqual([15, 12, 8][i]);
    if (i === 2) return;
    for (const { name, code } of files) {
      expect(code, name).not.toMatch(
        /\b(use[A-Z]\w*|fetch|\$fetch)\s*\(|from ["'].*(?:stores|organisms)\//,
      );
      for (const child of layers.slice(i === 0 ? 0 : 2).flat())
        expect(code, name).not.toMatch(new RegExp("<" + child.name + "\\b"));
    }
  });
});
