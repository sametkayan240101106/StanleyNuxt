<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ item: Product }>();
const { buy } = useBuy();
const index = ref(
  Math.max(
    0,
    props.item.variants?.findIndex(
      (v) => v.color === "Twilight" || v.color === "Blue Dream Wildflower",
    ) ?? 0,
  ),
);
const variant = computed(() => props.item.variants?.[index.value]);
const color = computed(() => variant.value?.color || props.item.colors[0]);
const price = computed(() => variant.value?.price ?? props.item.price);
</script>
<template>
  <article class="pd-pair">
    <NuxtLink :to="{ path: '/products/' + item.id, query: { color } }"
      ><img
        :src="variant?.image || item.gallery[0]"
        :alt="item.title"
        loading="lazy"
    /></NuxtLink>
    <div>
      <NuxtLink :to="{ path: '/products/' + item.id, query: { color } }">{{
        item.title.split(" | ")[0]
      }}</NuxtLink>
      <p :class="{ 'pd-sale': variant?.compareAt }">
        <MoneyText :amount="price" />
        <del v-if="variant?.compareAt"
          ><MoneyText :amount="variant.compareAt"
        /></del>
      </p>
      <small>{{
        [item.title.split(" | ")[1], color].filter(Boolean).join(" | ")
      }}</small>
      <div class="pd-chips">
        <button
          v-for="(v, i) in item.variants"
          :key="v.color"
          :aria-label="v.color"
          :aria-pressed="index === i"
          @click="index = i"
          :style="{ backgroundColor: v.swatchColor }"
        >
          <img v-if="!v.swatchColor" :src="v.image" loading="lazy" alt="" />
        </button>
      </div>
    </div>
    <button class="pd-buy" @click="buy(item, color, 1)">Add</button>
  </article>
</template>
