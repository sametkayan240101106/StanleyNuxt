<script setup lang="ts">
const checked = defineModel<boolean>();
</script>
<template><input type="checkbox" v-model="checked" /></template>
