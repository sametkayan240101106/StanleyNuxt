import type { Order } from "../types";
export function orderNumber(value: unknown) {
  return typeof value === "string"
    ? value.trim().replace(/^#\s*/, "").toLowerCase()
    : "";
}
export function findOrder(orders: Order[], value: unknown) {
  const id = orderNumber(value);
  return id ? orders.find((o) => o.id.toLowerCase() === id) : undefined;
}
export function shipment(
  order: Pick<Order, "date" | "placedAt" | "shipping">,
  now: number,
) {
  const start = Date.parse(order.placedAt ?? order.date);
  if (!Number.isFinite(start)) return null;
  const hours =
    order.shipping === "Express" ? [0, 2, 8, 26, 36] : [0, 6, 24, 72, 84];
  const labels = [
    "Order confirmed",
    "Preparing",
    "Shipped",
    "Out for delivery",
    "Delivered",
  ];
  const steps = labels.map((label, i) => ({
    label,
    time: start + hours[i] * 3600000,
  }));
  const current = Math.max(0, steps.filter((s) => s.time <= now).length - 1);
  return {
    steps,
    current,
    status: steps[current].label,
    delivered: current === steps.length - 1,
    arrival: steps[steps.length - 1].time,
  };
}
