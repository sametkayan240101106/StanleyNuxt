<script setup lang="ts">
import type { HomeGiftCard } from "~/types";
const props = defineProps<{ card: HomeGiftCard }>();
const selected = ref(0);
const hovered = ref<number | null>(null);
const swatchTrack = ref<HTMLElement>();
const canBack = ref(false);
const canForward = ref(false);
const current = computed(
  () => props.card.swatches[hovered.value ?? selected.value],
);
const price = computed(() => current.value?.price ?? props.card.price);
const compareAt = computed(
  () =>
    current.value?.compareAt ??
    ((hovered.value ?? selected.value) === 0
      ? props.card.compareAt
      : undefined),
);
const to = computed(() => ({
  path: "/products/" + props.card.id,
  query: { color: current.value?.color ?? props.card.color },
}));
let resize: ResizeObserver | undefined;
function updateColors() {
  const el = swatchTrack.value;
  if (!el) return;
  canBack.value = el.scrollLeft > 2;
  canForward.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
}
function select(i: number) {
  selected.value = i;
  hovered.value = null;
}
function scrollColors(direction: number) {
  swatchTrack.value?.scrollBy({
    left: direction * 102,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
onMounted(() => {
  updateColors();
  resize = new ResizeObserver(updateColors);
  if (swatchTrack.value) resize.observe(swatchTrack.value);
});
onBeforeUnmount(() => resize?.disconnect());
</script>
<template>
  <article class="home-gift-card">
    <NuxtLink :to="to" class="gift-card-photo">
      <img
        :src="current.image"
        :alt="card.title + ' ' + current.color"
        loading="lazy"
      />
    </NuxtLink>
    <slot />
    <div
      v-if="card.swatches.length > 1"
      class="gift-swatches"
      @mouseleave="hovered = null"
    >
      <button
        class="gift-swatches-arrow"
        type="button"
        aria-label="Previous colors"
        :disabled="!canBack"
        @click="scrollColors(-1)"
      >
        <StoreIcon name="chevron-right" class="reverse-icon" :size="12" />
      </button>
      <div
        ref="swatchTrack"
        class="gift-color-track"
        role="group"
        :aria-label="'Colors for ' + card.title"
        @scroll.passive="updateColors"
      >
        <button
          v-for="(variant, i) in card.swatches"
          :key="variant.color"
          type="button"
          :aria-pressed="selected === i"
          :title="variant.color"
          :aria-label="variant.color"
          :class="{ 'sold-out': variant.available === false }"
          @click="select(i)"
          @mouseenter="hovered = i"
          @focus="hovered = i"
          @blur="hovered = null"
        >
          <span
            class="gift-color-chip"
            :style="
              variant.swatchColor
                ? { backgroundColor: variant.swatchColor }
                : undefined
            "
          >
            <img
              v-if="variant.swatchImage"
              :src="variant.swatchImage"
              alt=""
              loading="lazy"
            />
            <img
              v-else-if="!variant.swatchColor"
              class="gift-swatch-crop"
              :src="variant.image"
              alt=""
              loading="lazy"
            />
          </span>
        </button>
      </div>
      <button
        class="gift-swatches-arrow"
        type="button"
        aria-label="More colors"
        :disabled="!canForward"
        @click="scrollColors(1)"
      >
        <StoreIcon name="chevron-right" :size="12" />
      </button>
    </div>
    <p class="gift-variant" aria-live="polite">
      {{
        [card.size, current.color === "Default" ? "" : current.color]
          .filter(Boolean)
          .join(" | ")
      }}
    </p>
    <div
      class="gift-badges"
      v-if="
        current.badge ||
        current.available === false ||
        (compareAt && compareAt > price)
      "
    >
      <span
        v-if="current.badge"
        :class="{
          'gift-new':
            current.badge === 'New Arrival' || current.badge === 'New',
        }"
        >{{ current.badge === "New" ? "New Arrival" : current.badge }}</span
      >
      <span v-if="current.available === false">Sold Out</span>
      <span v-else-if="compareAt && compareAt > price" class="gift-sale-badge"
        >Sale</span
      >
    </div>
    <NuxtLink :to="to" class="gift-name">{{ card.title }}</NuxtLink>
    <div class="gift-prices">
      <span :class="{ discount: compareAt && compareAt > price }"
        ><MoneyText :amount="price"
      /></span>
      <del v-if="compareAt && compareAt > price"
        ><MoneyText :amount="compareAt"
      /></del>
    </div>
    <NuxtLink
      class="gift-rating"
      :to="{ ...to, hash: '#reviews' }"
      :aria-label="
        (card.rating || 0) +
        ' out of 5, ' +
        (card.reviewCount || 0) +
        ' reviews'
      "
    >
      <span class="gift-stars" aria-hidden="true">
        <svg
          v-for="n in 5"
          :key="n"
          viewBox="0 0 24 24"
          :fill="n <= Math.round(card.rating || 0) ? 'currentColor' : 'none'"
        >
          <path
            d="M12 1.5 15.2 8.5 23 9.6 17.3 15 18.8 22.6 12 18.9 5.2 22.6 6.7 15 1 9.6 8.8 8.5Z"
            stroke="currentColor"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      {{ card.reviewCount || 0 }}
      {{ card.reviewCount === 1 ? "Review" : "Reviews" }}
    </NuxtLink>
  </article>
</template>
