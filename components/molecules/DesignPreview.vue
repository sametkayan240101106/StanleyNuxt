<script setup lang="ts">
import type { Personalization } from "~/types";
import { fonts, inks } from "~/lib/personalization";
const props = defineProps<{
  src: string;
  title: string;
  design: Personalization;
}>();
const size = computed(() =>
  Math.min(
    49,
    (props.design.vertical ? 320 : 235) /
      Math.max(1, Array.from(props.design.text).length * 0.79),
  ),
);
</script>
<template>
  <span class="design-preview">
    <img :src="src" :alt="title" />
    <svg viewBox="0 0 1000 1000" aria-hidden="true">
      <text
        :transform="
          'translate(' +
          design.x * 10 +
          ' ' +
          design.y * 10 +
          ') rotate(' +
          (design.vertical ? -90 : 0) +
          ')'
        "
        text-anchor="middle"
        dominant-baseline="central"
        :font-size="size"
        :font-family="fonts[design.font]"
        :font-weight="design.font === 'Bold' ? 900 : 500"
        :font-style="design.font === 'Script' ? 'italic' : 'normal'"
        :fill="inks[design.ink]"
      >
        {{ design.text }}
      </text>
    </svg>
  </span>
</template>
<style scoped>
.design-preview {
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  isolation: isolate;
}
.design-preview img,
.design-preview svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.design-preview svg {
  pointer-events: none;
  filter: drop-shadow(0 1px 0 rgba(0, 0, 0, 0.12));
}
</style>
