<script setup lang="ts">
defineProps<{ amount: number }>();
</script>
<template>
  <span>${{ amount.toFixed(2) }}</span>
</template>
