<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Order details");
const user = useAuth();
const route = useRoute(),
  order = computed(() => user.orders.find((o) => o.id === route.params.id));
</script>
<template>
  <section>
    <h1>Order details</h1>
    <div v-if="order">
      <OrderTile :order="order" />
      <p>{{ order.address.street }} · {{ order.address.city }}</p>
      <SummaryRow
        v-for="l in order.items"
        :key="l.id + l.color"
        :name="l.title + ' × ' + l.quantity"
        :price="l.quantity * l.price"
      />
    </div>
    <p v-else>Order not found.</p>
  </section>
</template>
