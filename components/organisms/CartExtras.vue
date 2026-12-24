<script setup lang="ts">
import type { Detail, Product } from "~/types";
const cart = useCart(),
  api = useMarket(),
  index = ref(0);
const { data } = useFetch<Detail>(
  api + "/products/the-quencher-h2-0-flowstate-tumbler-40-oz-last-call",
  { lazy: true, server: false },
);
const items = computed<Product[]>(() => {
  if (!data.value) return [];
  const { product, info, related } = data.value;
  const variants = product.variants?.filter((v) =>
    info.options.some((o) => o.color === v.color && o.stock),
  );
  return [{ ...product, variants }, ...related]
    .filter((p) => !cart.lines.some((l) => l.id === p.id))
    .slice(0, 4);
});
watch(items, () => (index.value = 0));
</script>
<template>
  <section class="bag-extras" v-if="items.length" aria-label="Grab some extras">
    <div class="spread">
      <h2>Grab some extras!</h2>
      <div>
        <button
          aria-label="Previous extra"
          :disabled="index === 0"
          @click="index--"
        >
          ←
        </button>
        <button
          aria-label="Next extra"
          :disabled="index >= items.length - 1"
          @click="index++"
        >
          →
        </button>
      </div>
    </div>
    <Transition name="fade" mode="out-in"
      ><ProductPair
        v-if="items[index]"
        :key="items[index].id"
        :item="items[index]"
    /></Transition>
    <div class="bag-dots">
      <button
        v-for="(item, i) in items"
        :key="item.id"
        :aria-label="'Show ' + item.title"
        :aria-pressed="index === i"
        @click="index = i"
      />
    </div>
  </section>
</template>
