<script setup lang="ts">
import type { Product, HomeGiftCard } from "~/types";
const props = defineProps<{ item: Product; liked: boolean }>();
defineEmits<{ peek: []; like: [] }>();
const card = computed<HomeGiftCard>(() => {
  const p = props.item;
  const [title, ...sizes] = p.title.split(" | ");
  const swatches = p.variants?.length
    ? p.variants
    : [
        {
          color: p.colors[0] || "Default",
          image: p.gallery[0],
        },
      ];
  return {
    id: p.id,
    title,
    size: sizes.join(" | "),
    price: p.price,
    color: swatches[0].color,
    swatches,
    rating: p.rating,
    reviewCount: p.reviewCount,
  };
});
</script>
<template>
  <HomeGiftCard :card="card" class="tile">
    <RoundButton
      class="heart"
      :aria-pressed="liked"
      aria-label="Favorite"
      @click="$emit('like')"
      >{{ liked ? "♥" : "♡" }}</RoundButton
    >
    <button class="peek" @click="$emit('peek')">Quick view</button>
  </HomeGiftCard>
</template>
