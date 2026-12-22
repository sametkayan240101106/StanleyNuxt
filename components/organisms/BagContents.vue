<script setup lang="ts">
const cart = useCart();
defineProps<{ mini?: boolean }>();
</script>
<template>
  <div>
    <h1>Your bag ({{ cart.count }})</h1>
    <LoadState :empty="!cart.count"
      ><LineItem
        v-for="(l, i) in cart.lines"
        :line="l"
        :key="l.id + l.color"
        @change="cart.change(i, $event)"
      /><SummaryRow name="Subtotal" :price="cart.total" />
      <div class="stack">
        <NuxtLink v-if="mini" class="link" to="/cart">View bag</NuxtLink
        ><NuxtLink class="action" to="/checkout/address">Checkout</NuxtLink>
      </div></LoadState
    >
  </div>
</template>
