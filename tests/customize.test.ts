import { test, expect, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { ref, computed } from "vue";
import { useCart } from "../stores/cart";
import type { Personalization, Product } from "../types";
import { lineKey } from "../lib/personalization";

test("separate designs survive cart and order serialization", () => {
  vi.stubGlobal("ref", ref);
  vi.stubGlobal("computed", computed);
  try {
    setActivePinia(createPinia());
    const cart = useCart();
    const p: Product = {
      id: "test",
      title: "Cup",
      brand: "Stanley",
      colors: ["Pink"],
      price: 45,
      gallery: ["cup.png"],
      variants: [{ color: "Pink", image: "pink.png", price: 40 }],
    };
    const d: Personalization = {
      text: "Ada",
      font: "Classic",
      ink: "Gold",
      vertical: false,
      x: 44,
      y: 61,
    };
    cart.add(p, "Pink", 1, d);
    cart.add(p, "Pink", 1, { ...d });
    d.text = "Ece";
    cart.add(p, "Pink", 1, d);
    cart.add(p, "Pink", 1, { ...d, vertical: true });
    cart.add(p, "Pink");
    expect(cart.lines.map((l) => l.quantity)).toEqual([2, 1, 1, 1]);
    expect(cart.total).toBe(200);
    const saved = JSON.parse(JSON.stringify(cart.lines)) as typeof cart.lines;
    expect(saved[0].design?.text).toBe("Ada");
    expect(saved[1].design?.text).toBe("Ece");
    expect(new Set(saved.map(lineKey)).size).toBe(4);
    expect(saved[3].design).toBeUndefined();
  } finally {
    vi.unstubAllGlobals();
  }
});
