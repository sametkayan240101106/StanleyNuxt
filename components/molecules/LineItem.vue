<script setup lang="ts">
import type { Line } from "~/types";
import { designLabel } from "~/lib/personalization";
const props = defineProps<{ line: Line }>();
defineEmits<{ change: [n: number] }>();
const to = computed(() => ({
  path: "/products/" + props.line.id,
  query: { color: props.line.color },
}));
</script>
<template>
  <article class="bag-item">
    <NuxtLink :to="to"
      ><DesignPreview
        v-if="line.design"
        :src="line.image"
        :title="line.title"
        :design="line.design" /><img v-else :src="line.image" :alt="line.title"
    /></NuxtLink>
    <div>
      <div class="spread">
        <NuxtLink :to="to">{{ line.title.split(" | ")[0] }}</NuxtLink>
        <button
          :aria-label="'Remove ' + line.title"
          @click="$emit('change', 0)"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M3 6h18M9 6V3h6v3M6 9l1 12h10l1-12M10 10v8m4-8v8" />
          </svg>
        </button>
      </div>
      <small>{{
        [
          ...line.title.split(" | ").slice(1),
          line.color === "Default" ? "" : line.color,
        ]
          .filter(Boolean)
          .join(" | ")
      }}</small>
      <small v-if="line.design" style="overflow-wrap: anywhere">{{
        designLabel(line.design)
      }}</small>
      <div class="spread">
        <QuantityPicker
          :n="line.quantity"
          :min="1"
          @change="$emit('change', $event)"
        /><MoneyText :amount="line.price * line.quantity" />
      </div>
    </div>
  </article>
</template>
