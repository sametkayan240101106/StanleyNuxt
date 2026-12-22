<script setup lang="ts">
import type { HomeGiftCard } from "~/types";
const props = defineProps<{ card: HomeGiftCard }>();
const selected = ref(0);
const swatchTrack = ref<HTMLElement>();
const current = computed(() => props.card.swatches[selected.value]);
const price = computed(() => current.value?.price ?? props.card.price);
const compareAt = computed(
  () =>
    current.value?.compareAt ??
    (selected.value === 0 ? props.card.compareAt : undefined),
);
const to = computed(() => ({
  path: "/products/" + props.card.id,
  query: { color: current.value?.color ?? props.card.color },
}));
function select(i: number) {
  selected.value = i;
}
function scrollColors(direction: number) {
  swatchTrack.value?.scrollBy({ left: direction * 112, behavior: "smooth" });
}
</script>
<template>
  <article class="home-gift-card">
    <NuxtLink :to="to" class="gift-card-photo"
      ><img
        :src="current.image"
        :alt="card.title + ' ' + current.color"
        loading="lazy"
    /></NuxtLink>
    <div v-if="card.swatches.length > 1" class="gift-swatches">
      <button
        v-if="card.swatches.length > 5"
        class="gift-swatches-arrow"
        type="button"
        aria-label="Previous colors"
        @click="scrollColors(-1)"
      >
        ‹
      </button>
      <div
        ref="swatchTrack"
        class="gift-color-track"
        role="group"
        :aria-label="'Colors for ' + card.title"
      >
        <button
          v-for="(variant, i) in card.swatches"
          :key="variant.color"
          type="button"
          :aria-pressed="selected === i"
          :title="variant.color"
          :aria-label="variant.color"
          @click="select(i)"
          @focus="select(i)"
          @mouseenter="select(i)"
        >
          <img :src="variant.image" :alt="variant.color" loading="lazy" />
        </button>
      </div>
      <button
        v-if="card.swatches.length > 5"
        class="gift-swatches-arrow"
        type="button"
        aria-label="More colors"
        @click="scrollColors(1)"
      >
        ›
      </button>
    </div>
    <p class="gift-variant" aria-live="polite">
      {{ card.size }} | {{ current.color }}
    </p>
    <NuxtLink :to="to" class="gift-name">{{ card.title }}</NuxtLink>
    <div class="gift-prices">
      <span :class="{ discount: compareAt && compareAt > price }"
        ><MoneyText :amount="price" /></span
      ><del v-if="compareAt && compareAt > price"
        ><MoneyText :amount="compareAt"
      /></del>
    </div>
  </article>
</template>
