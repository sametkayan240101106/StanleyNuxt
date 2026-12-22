<script setup lang="ts">
const selection = defineModel<string>();
defineProps<{ options: string[] }>();
</script>
<template>
  <select class="field" v-model="selection">
    <option v-for="opt in options" :key="opt">{{ opt }}</option>
  </select>
</template>
