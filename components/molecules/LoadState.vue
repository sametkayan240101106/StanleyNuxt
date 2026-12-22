<script setup lang="ts">
defineProps<{ pending?: boolean; failed?: boolean; empty?: boolean }>();
defineEmits<{ retry: [] }>();
</script>
<template>
  <BusySpin v-if="pending" />
  <div v-else-if="failed" class="box">
    <FormError>Could not load this section.</FormError>
    <ActionButton @click="$emit('retry')">Try again</ActionButton>
  </div>
  <p v-else-if="empty">
    Nothing here yet.
    <NuxtLink class="link" to="/search">Explore products</NuxtLink>
  </p>
  <slot v-else />
</template>
