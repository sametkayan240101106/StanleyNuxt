<script setup lang="ts">
defineProps<{ label: string }>();
const value = defineModel<boolean>();
</script>
<template>
  <FieldLabel><TickBox v-model="value" /> {{ label }}</FieldLabel>
</template>
