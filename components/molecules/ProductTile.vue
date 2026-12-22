<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ item: Product; liked: boolean }>();
defineEmits<{ peek: []; like: [] }>();
const selected = ref(0);
const expanded = ref(false);
const variants = computed(() => props.item.variants || []);
const visibleVariants = computed(() =>
  expanded.value ? variants.value : variants.value.slice(0, 5),
);
const current = computed(() => variants.value[selected.value]);
const image = computed(() => current.value?.image || props.item.gallery[0]);
watch(
  () => props.item.id,
  () => (selected.value = 0),
);
</script>
<template>
  <article class="tile">
    <NuxtLink
      :to="{
        path: '/products/' + item.id,
        query: current ? { color: current.color } : {},
      }"
      class="tile-image"
    >
      <PhotoFrame
        :src="image"
        :alt="item.title + (current ? ' · ' + current.color : '')"
      />
    </NuxtLink>
    <div v-if="variants.length > 1" class="tile-color-selection">
      <div
        class="tile-colors"
        :class="{ expanded }"
        role="group"
        :aria-label="'Colors for ' + item.title"
      >
        <button
          v-for="(variant, i) in visibleVariants"
          :key="variant.color"
          type="button"
          :aria-label="variant.color"
          :aria-pressed="i === selected"
          :title="variant.color"
          @click="selected = i"
          @mouseenter="selected = i"
          @focus="selected = i"
        >
          <img
            :src="variant.image"
            :alt="variant.color"
            loading="lazy"
          /></button
        ><button
          v-if="variants.length > 5"
          type="button"
          class="more-colors"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          {{ expanded ? "−" : "+" + (variants.length - 5) }}
        </button>
      </div>
      <small aria-live="polite">{{ current?.color }}</small>
    </div>
    <NuxtLink
      :to="{
        path: '/products/' + item.id,
        query: current ? { color: current.color } : {},
      }"
    >
      <div class="spread">
        <strong>{{ item.title }}</strong><MoneyText :amount="item.price" />
      </div>
      <small>{{ item.brand }} · {{ item.colors.length }} colors</small>
    </NuxtLink>
    <RoundButton
      class="heart"
      :aria-pressed="liked"
      aria-label="Favorite"
      @click="$emit('like')"
      >{{ liked ? "♥" : "♡" }}</RoundButton
    >
    <button class="peek" @click="$emit('peek')">Quick view</button>
  </article>
</template>
