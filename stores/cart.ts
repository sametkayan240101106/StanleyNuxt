import { defineStore } from "pinia";
import type { Line, Product, Personalization } from "~/types";
import { lineKey } from "../lib/personalization";
export const useCart = defineStore("cart", () => {
  const lines = ref<Line[]>([]);
  const total = computed(() =>
    lines.value.reduce((s, l) => s + l.quantity * l.price, 0),
  );
  const count = computed(() => lines.value.reduce((s, l) => s + l.quantity, 0));
  function add(
    p: Product,
    color: string,
    quantity = 1,
    design?: Personalization,
  ) {
    const key = lineKey({ id: p.id, color, design });
    const row = lines.value.find((l) => lineKey(l) === key);
    if (row) row.quantity += quantity;
    else
      lines.value.push({
        id: p.id,
        title: p.title,
        price: p.variants?.find((v) => v.color === color)?.price ?? p.price,
        image:
          p.variants?.find((v) => v.color === color)?.image || p.gallery[0],
        color,
        ...(design ? { design: { ...design } } : {}),
        quantity,
      });
  }
  function change(i: number, n: number) {
    if (n < 1) lines.value.splice(i, 1);
    else lines.value[i].quantity = n;
  }
  return { lines, total, count, add, change };
});
