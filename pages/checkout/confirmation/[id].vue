<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: "auth" });
const route = useRoute(),
  user = useAuth();
useMeta(() => "Confirmation");
</script>
<template>
  <section v-if="user.orders.some((o) => o.id === route.params.id)">
    <h1>Thank you!</h1>
    <p>Demo order #{{ route.params.id }} confirmed.</p>
    <NuxtLink class="action" :to="'/account/orders/' + route.params.id"
      >View order</NuxtLink
    >
  </section>
  <p v-else>Order not found</p>
</template>
