<script setup lang="ts">
defineProps<{ stars: number }>();
</script>
<template>
  <span class="stars" :aria-label="stars + ' out of 5'">{{
    "★".repeat(stars) + "☆".repeat(5 - stars)
  }}</span>
</template>
