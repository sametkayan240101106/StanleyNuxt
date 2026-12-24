import { expect, test } from "vitest";
import { findOrder, shipment } from "../lib/tracking";
const order = {
  id: "sample01",
  date: "2026-01-01",
  shipping: "Standard",
  items: [],
  total: 20,
  address: { name: "Test", street: "Example", city: "Demo", zip: "00000" },
};
const start = Date.parse(order.date);
const hour = 3600000;
test("lookup only accepts exact orders in the provided account", () => {
  expect(findOrder([order], " #SAMPLE01 ")).toBe(order);
  expect(findOrder([], "sample01")).toBeUndefined();
  expect(findOrder([order], "sample")).toBeUndefined();
  expect(findOrder([order], ["sample01"])).toBeUndefined();
});
test("older orders progress through each standard shipping milestone", () => {
  expect(
    [0, 6, 24, 72, 84, 200].map(
      (h) => shipment(order, start + h * hour)?.current,
    ),
  ).toEqual([0, 1, 2, 3, 4, 4]);
  expect(shipment(order, start + 84 * hour)?.delivered).toBe(true);
});
test("express uses the exact checkout time across midnight", () => {
  const placedAt = "2026-01-01T23:45:00Z";
  const express = { ...order, shipping: "Express", placedAt };
  const at = Date.parse(placedAt);
  expect(shipment(express, at)?.current).toBe(0);
  expect(shipment(express, at + 8 * hour)?.status).toBe("Shipped");
  expect(shipment(express, at + 36 * hour)?.delivered).toBe(true);
  expect(shipment({ ...order, placedAt }, at + 36 * hour)?.delivered).toBe(
    false,
  );
  expect(shipment({ ...order, date: "invalid" }, start)).toBeNull();
});
