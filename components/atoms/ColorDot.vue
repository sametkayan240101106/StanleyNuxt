<script setup lang="ts">
defineProps<{ color: string }>();
const colors: Record<string, string> = {
  Glacier: "#bed8dd",
  Pine: "#46584b",
  Clay: "#c67c5b",
  Ink: "#292937",
};
</script>
<template>
  <button
    class="swatch"
    :style="{ background: colors[color] }"
    :aria-label="color"
    :title="color"
  />
</template>
