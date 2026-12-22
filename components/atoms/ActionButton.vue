<script setup lang="ts">
defineProps<{ light?: boolean }>();
</script>
<template>
  <button class="action" :class="{ light }"><slot /></button>
</template>
