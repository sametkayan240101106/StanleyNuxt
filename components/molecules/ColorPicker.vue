<script setup lang="ts">
defineProps<{
  colors: string[];
  variants?: { color: string; image: string }[];
}>();
const color = defineModel<string>();
</script>
<template>
  <div>
    <p>Color · {{ color }}</p>
    <div
      v-if="variants?.length"
      class="tile-colors detail-colors"
      role="group"
      aria-label="Choose color"
    >
      <button
        v-for="variant in variants"
        :key="variant.color"
        type="button"
        :aria-pressed="color === variant.color"
        :aria-label="variant.color"
        :title="variant.color"
        @click="color = variant.color"
      >
        <img :src="variant.image" :alt="variant.color" loading="lazy" />
      </button>
    </div>
    <div v-else class="row">
      <ColorDot
        v-for="c in colors"
        :key="c"
        :color="c"
        :aria-pressed="color === c"
        @click="color = c"
      />
    </div>
  </div>
</template>
