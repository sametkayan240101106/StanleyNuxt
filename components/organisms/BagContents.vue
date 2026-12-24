<script setup lang="ts">
import { lineKey } from "~/lib/personalization";
const props = defineProps<{ mini?: boolean }>();
const cart = useCart(),
  ui = useUi();
const remaining = computed(() => Math.max(0, 50 - cart.total));
</script>
<template>
  <div class="shopping-bag" :class="{ 'bag-mini': props.mini }">
    <h1>Your Cart &nbsp;({{ cart.count }})</h1>
    <template v-if="cart.count">
      <div class="bag-progress">
        <div>
          <span>$0</span
          ><progress
            :value="Math.min(50, cart.total)"
            max="50"
            aria-label="Free standard shipping"
          /><span>$50</span>
        </div>
        <p aria-live="polite">
          <template v-if="remaining"
            >You're <MoneyText :amount="remaining" /> away from FREE STANDARD
            SHIPPING</template
          ><template v-else>You've earned FREE STANDARD SHIPPING</template>
        </p>
      </div>
      <div class="bag-body">
        <LineItem
          v-for="(line, i) in cart.lines"
          :key="lineKey(line)"
          :line="line"
          @change="cart.change(i, $event)"
        />
        <CartExtras />
      </div>
      <div class="bag-bottom">
        <SummaryRow name="Subtotal" :price="cart.total" />
        <NuxtLink class="bag-pay" to="/checkout/address" @click="ui.panel = ''"
          >Checkout</NuxtLink
        >
        <NuxtLink v-if="mini" class="link" to="/cart" @click="ui.panel = ''"
          >View Full Cart</NuxtLink
        >
      </div>
    </template>
    <div v-else class="bag-empty">
      <p>Your cart is empty.</p>
      <NuxtLink class="bag-pay" to="/collections/all" @click="ui.panel = ''"
        >Continue Shopping</NuxtLink
      >
    </div>
  </div>
</template>
