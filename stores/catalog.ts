import { defineStore } from "pinia";
import type { Product } from "~/types";
export const useCatalog = defineStore("catalog", () => {
  const preview = ref<Product>(),
    recent = ref<Product[]>([]);
  function visit(p: Product) {
    recent.value = [p, ...recent.value.filter((v) => v.id !== p.id)].slice(
      0,
      4,
    );
  }
  return { preview, recent, visit };
});
