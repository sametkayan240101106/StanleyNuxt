<script setup lang="ts">
import { lineKey, designLabel } from "~/lib/personalization";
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
      <NuxtLink
        class="action"
        :to="{ path: '/pages/order-tracking', query: { order: order.id } }"
        >Track my order</NuxtLink
      >
      <p>{{ order.address.street }} · {{ order.address.city }}</p>
      <SummaryRow
        v-for="l in order.items"
        :key="lineKey(l)"
        :name="
          l.title +
          (l.design ? ' · ' + l.color + ' · ' + designLabel(l.design) : '') +
          ' × ' +
          l.quantity
        "
        :price="l.quantity * l.price"
      />
    </div>
    <p v-else>Order not found.</p>
  </section>
</template>
