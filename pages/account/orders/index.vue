<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Orders");
const user = useAuth();
</script>
<template>
  <section>
    <h1>Orders</h1>
    <NuxtLink class="link" to="/pages/order-tracking">Track an order</NuxtLink>
    <LoadState :empty="!user.orders.length"
      ><OrderTile v-for="o in user.orders" :key="o.id" :order="o"
    /></LoadState>
  </section>
</template>
