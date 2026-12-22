<script setup lang="ts">
defineProps<{ name: string; size?: number }>();
</script>
<template>
  <img
    class="store-icon"
    :src="'/media/icon-' + name + '.svg'"
    :width="size || 16"
    :height="size || 16"
    alt=""
    aria-hidden="true"
  />
</template>
