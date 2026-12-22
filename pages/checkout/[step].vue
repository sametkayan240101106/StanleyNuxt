<script setup lang="ts">
definePageMeta({
  layout: "checkout",
  middleware: ["auth", "filled"],
  validate: (r) =>
    ["address", "shipping", "payment"].includes(String(r.params.step)),
});
const route = useRoute(),
  user = useAuth(),
  cart = useCart(),
  step = computed(() => route.params.step),
  check = useValidation();
const selected = useState("addressIndex", () => 0),
  shipping = useState("shipping", () => ""),
  method = ref(""),
  confirmed = ref(false),
  error = ref("");
const fee = computed(() =>
  shipping.value === "Express" ? 12 : cart.total >= 50 ? 0 : 5,
);
useMeta(() => "Checkout");
async function next() {
  error.value = "";
  if (!user.addresses[selected.value]) {
    error.value = "Choose a delivery address";
    return;
  }
  if (step.value === "address") {
    await navigateTo("/checkout/shipping");
    return;
  }
  if (!shipping.value) {
    error.value = "Select a delivery method";
    return;
  }
  if (step.value === "shipping") {
    await navigateTo("/checkout/payment");
    return;
  }
  error.value = check.payment(confirmed.value, method.value);
  if (error.value) return;
  if (method.value === "decline") {
    error.value = "Payment declined in simulation. Please retry.";
    return;
  }
  const id = crypto.randomUUID().slice(0, 8);
  user.orders.unshift({
    id,
    address: { ...user.addresses[selected.value] },
    shipping: shipping.value,
    date: new Date().toISOString().slice(0, 10),
    items: cart.lines.map((l) => ({ ...l })),
    total: fee.value + cart.total,
  });
  cart.lines = [];
  shipping.value = "";
  selected.value = 0;
  await navigateTo("/checkout/confirmation/" + id);
}
</script>
<template>
  <section class="stack">
    <h1>{{ step }}</h1>
    <template v-if="step === 'address'"
      ><AddressBook /><label v-for="(a, i) in user.addresses" :key="i"
        ><input type="radio" :value="i" v-model="selected" />{{
          a.street
        }}</label
      ></template
    ><template v-else-if="step === 'shipping'"
      ><label v-for="s in ['Standard', 'Express']" :key="s"
        ><input type="radio" v-model="shipping" :value="s" />{{ s }} ·
        <MoneyText
          :amount="
            s === 'Express' ? 12 : cart.total >= 50 ? 0 : 5
          " /></label></template
    ><template v-else
      ><p>Simulation only. No money will be charged.</p>
      <label
        ><input type="radio" value="approve" v-model="method" />Demo
        approval</label
      ><label
        ><input type="radio" value="decline" v-model="method" />Demo
        decline</label
      ><CheckField label="Confirm demo order" v-model="confirmed" /></template
    ><SummaryRow name="Items" :price="cart.total" /><SummaryRow
      v-if="shipping"
      name="Delivery"
      :price="fee"
    /><SummaryRow
      name="Total"
      :price="cart.total + (shipping ? fee : 0)"
    /><FormError v-if="error">{{ error }}</FormError
    ><ActionButton @click="next">{{
      step === "payment" ? "Place order" : "Continue"
    }}</ActionButton
    ><NuxtLink class="link" v-if="step !== 'address'" to="/checkout/address"
      >Change address</NuxtLink
    >
  </section>
</template>
