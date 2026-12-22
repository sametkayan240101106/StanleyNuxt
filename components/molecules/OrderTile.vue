<script setup lang="ts">
import type { Order } from "~/types";
defineProps<{ order: Order }>();
</script>
<template>
  <NuxtLink class="spread box" :to="'/account/orders/' + order.id"
    ><span>{{ order.date }} · #{{ order.id }}</span
    ><StatusPill>{{ order.shipping }}</StatusPill
    ><MoneyText :amount="order.total"
  /></NuxtLink>
</template>
