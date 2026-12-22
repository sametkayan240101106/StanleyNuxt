import { defineStore } from "pinia";
import type { Product } from "~/types";
export const useFavorites = defineStore("favorites", () => {
  const items = ref<Product[]>([]);
  function toggle(p: Product) {
    let i = items.value.findIndex((v) => v.id === p.id);
    if (i < 0) items.value.push(p);
    else items.value.splice(i, 1);
  }
  return { items, toggle };
});
