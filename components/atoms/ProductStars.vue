<script setup lang="ts">
defineProps<{ score: number }>();
</script>
<template>
  <span class="pd-stars" :aria-label="score + ' out of 5'"
    ><span
      v-for="n in 5"
      :key="n"
      :style="{ '--fill': Math.min(1, Math.max(0, score - n + 1)) * 100 + '%' }"
      >★</span
    ></span
  >
</template>
