<script setup lang="ts">
const value = defineModel<string>();
</script>
<template><input v-model="value" class="field" /></template>
