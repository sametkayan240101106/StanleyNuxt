<script setup lang="ts">
const query = defineModel<string>();
defineEmits<{ search: [] }>();
</script>
<template>
  <form class="row" @submit.prevent="$emit('search')">
    <TextBox
      v-model="query"
      type="search"
      placeholder="Search"
      aria-label="Search"
    /><ActionButton>Search</ActionButton>
  </form>
</template>
