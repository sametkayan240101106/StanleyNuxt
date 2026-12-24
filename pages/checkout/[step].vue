<script setup lang="ts">
import { lineKey, designLabel } from "~/lib/personalization";
import type { Address } from "~/types";
import { checkoutSteps, allowedStep } from "~/lib/checkoutSteps";
definePageMeta({
  layout: "checkout",
  middleware: ["auth", "filled"],
  key: "checkout-steps",
  validate: (r) =>
    ["address", "shipping", "payment"].includes(String(r.params.step)),
});
const route = useRoute();
const step = computed(() => route.params.step);
const labels = {
  address: "Delivery",
  shipping: "Shipping",
  payment: "Payment",
};
useMeta(() => "Checkout · " + labels[step.value as keyof typeof labels]);
const user = useAuth(),
  cart = useCart(),
  check = useValidation();
const address = reactive({
  first: "",
  last: "",
  street: "",
  city: "",
  state: "",
  zip: "",
  company: "",
  apt: "",
  phone: "",
});
const states =
  "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(
    " ",
  );
const search = ref(""),
  looking = ref(false),
  shipping = ref(""),
  payment = ref("Credit card"),
  confirmed = ref(false),
  method = ref("approve"),
  error = ref(""),
  busy = ref(false),
  code = ref(""),
  applied = ref(""),
  couponMessage = ref(""),
  idNotice = ref(false),
  save = ref(!!user.profile?.demoPayment),
  billingSame = ref(true),
  billing = ref(""),
  news = ref(false);
const addressList = computed(() =>
  user.addresses.filter((a) =>
    [a.street, a.city, a.zip, a.name]
      .join(" ")
      .toLowerCase()
      .includes(search.value.toLowerCase()),
  ),
);
function hideSearch(event: FocusEvent) {
  if (
    !(event.currentTarget as HTMLElement).contains(
      event.relatedTarget as Node | null,
    )
  )
    looking.value = false;
}
function useSaved(a: Address) {
  const [first, ...last] = a.name.split(" ");
  Object.assign(address, {
    first,
    last: last.join(" "),
    street: a.street,
    city: a.city,
    zip: a.zip,
    state: a.state || "",
    apt: a.apt || "",
    company: a.company || "",
  });
  looking.value = false;
  search.value = "";
}
const delivery = computed<Address>(() => ({
  name: (address.first + " " + address.last).trim(),
  street: address.street,
  city: address.city,
  zip: address.zip,
}));
const ready = computed(
  () =>
    !!(
      address.first.trim() &&
      address.last.trim() &&
      address.state &&
      !check.address(delivery.value)
    ),
);
const acceptedShipping = ref(false);
watch(address, () => {
  acceptedShipping.value = false;
  confirmed.value = false;
});
watch([shipping, payment, applied], () => {
  confirmed.value = false;
});
watch(shipping, () => {
  acceptedShipping.value = false;
});
function available(target: unknown) {
  return allowedStep(
    target,
    ready.value,
    !!shipping.value && acceptedShipping.value,
  );
}
watch(
  step,
  (value) => {
    if (!value || busy.value) return;
    error.value = "";
    confirmed.value = false;
    const permitted = available(value);
    if (value !== permitted)
      return navigateTo("/checkout/" + permitted, { replace: true });
    window.scrollTo(0, 0);
  },
  { immediate: true },
);
const amounts = computed(() =>
  checkoutAmounts(cart.total, shipping.value, applied.value),
);
function apply() {
  if (code.value.trim().toUpperCase() === "STANLEY20") {
    applied.value = "STANLEY20";
    couponMessage.value = "20% demo discount applied";
    code.value = "";
  } else couponMessage.value = "Invalid demo code. Try STANLEY20.";
}
const methods = [
  "Credit card",
  "Shop Pay",
  "Apple Pay",
  "PayPal",
  "Pay with Klarna",
  "Google Pay",
];
function express(name: string) {
  payment.value = name;
  document.querySelector<HTMLInputElement>(".co-lookup input")?.focus();
}
function advance() {
  if (busy.value || !cart.count) return;
  if (!ready.value) {
    error.value = "Complete your delivery address first.";
    return;
  }
  if (step.value === "address") {
    if (!shipping.value) shipping.value = "Standard";
    return navigateTo("/checkout/shipping");
  }
  if (!shipping.value) {
    error.value = "Select a shipping method.";
    return;
  }
  if (step.value === "shipping") {
    acceptedShipping.value = true;
    return navigateTo("/checkout/payment");
  }
  if (step.value === "payment" && acceptedShipping.value) return submit();
}
async function submit() {
  if (busy.value || !cart.count || !user.profile) return;
  if (!ready.value || !shipping.value) {
    error.value =
      "Complete your delivery address and choose a shipping method.";
    return;
  }
  if (!billingSame.value && !billing.value.trim()) {
    error.value = "Enter a fictional billing address.";
    return;
  }
  error.value = check.payment(confirmed.value, method.value);
  if (error.value) return;
  if (method.value === "decline") {
    error.value = "Payment declined in simulation. Please retry.";
    return;
  }
  busy.value = true;
  const id = crypto.randomUUID().slice(0, 8);
  const placedAt = new Date().toISOString();
  user.orders.unshift({
    id,
    address: {
      ...delivery.value,
      state: address.state,
      company: address.company,
      apt: address.apt,
    },
    shipping: shipping.value,
    placedAt,
    date: placedAt.slice(0, 10),
    items: cart.lines.map((l) => ({ ...l })),
    total: amounts.value.total,
    fee: amounts.value.fee,
    discount: amounts.value.discount,
  });
  user.profile.demoPayment = save.value;
  cart.lines = [];
  await navigateTo("/checkout/confirmation/" + id);
}
</script>
<template>
  <div class="co-grid">
    <div class="co-left">
      <nav class="steps" aria-label="Checkout steps">
        <button
          v-for="(name, i) in checkoutSteps"
          :key="name"
          :aria-current="step === name ? 'step' : undefined"
          :disabled="step === name || available(name) !== name || busy"
          @click="navigateTo('/checkout/' + name)"
        >
          <span>{{ i + 1 }}</span>{{ labels[name] }}
        </button>
      </nav>
      <p class="co-note">Classroom demo · Use fictional details only.</p>
      <div v-if="step === 'address'" class="co-express">
        <p>Express checkout</p>
        <div>
          <button
            @click="express('Shop Pay')"
            aria-label="Shop Pay"
            class="shop-logo"
          >
            shop <b>Pay</b>
          </button>
          <button
            @click="express('PayPal')"
            aria-label="PayPal"
            class="paypal-logo"
          >
            Pay<i>Pal</i>
          </button>
          <button
            @click="express('Google Pay')"
            aria-label="Google Pay"
            class="google-logo"
          >
            <strong>G</strong> Pay
          </button>
        </div>
        <p v-if="payment !== 'Credit card'" role="status">
          {{ payment }} selected for the payment step.
        </p>
        <div class="co-or">OR</div>
      </div>
      <NuxtLink to="/account" class="co-user"
        ><span>{{
          (user.profile?.name || user.profile?.email || "K")
            .slice(0, 1)
            .toUpperCase()
        }}</span
        >{{ user.profile?.contactEmail || user.profile?.email }}
        <b>⋮</b></NuxtLink
      >
      <section v-if="step !== 'address'" class="recap">
        <div>
          <span>Ship to</span>
          <div>
            {{ delivery.name }}<br />{{ address.street }} {{ address.apt }},
            {{ address.city }}, {{ address.state }} {{ address.zip }}
          </div>
          <NuxtLink to="/checkout/address">Edit</NuxtLink>
        </div>
        <div v-if="step === 'payment'">
          <span>Method</span>
          <div>{{ shipping }} · <MoneyText :amount="amounts.fee" /></div>
          <NuxtLink to="/checkout/shipping">Edit</NuxtLink>
        </div>
      </section>
      <form @submit.prevent="advance" autocomplete="off">
        <template v-if="step === 'address'">
          <h1>Delivery</h1>
          <div class="co-fields">
            <div
              class="co-lookup"
              @keydown.esc="looking = false"
              @focusout="hideSearch"
            >
              <StoreIcon name="search" />
              <input
                v-model="search"
                @focus="looking = true"
                @input="looking = true"
                placeholder="Search for address"
                aria-label="Search saved addresses"
                type="search"
              />
              <div v-if="looking" class="co-results">
                <button
                  v-for="(a, i) in addressList"
                  :key="i"
                  type="button"
                  @click="useSaved(a)"
                >
                  {{ a.name }} · {{ a.street }}, {{ a.city }} {{ a.zip }}
                </button>
                <button
                  v-if="search.trim()"
                  type="button"
                  @click="
                    address.street = search;
                    looking = false;
                    search = '';
                  "
                >
                  Use “{{ search }}” as street address
                </button>
                <p v-else-if="!addressList.length">No saved addresses</p>
              </div>
            </div>
            <label class="co-country"
              >Country/Region<select aria-label="Country/Region">
                <option>United States</option>
              </select></label
            >
            <div class="co-fields-row">
              <input
                v-model.trim="address.first"
                placeholder="First name"
                aria-label="First name"
                required
              /><input
                v-model.trim="address.last"
                placeholder="Last name"
                aria-label="Last name"
                required
              />
            </div>
            <input
              v-model.trim="address.company"
              aria-label="Company"
              placeholder="Company (optional)"
            />
            <div class="co-street">
              <input
                v-model.trim="address.street"
                placeholder="Address"
                aria-label="Address"
                required
              /><StoreIcon name="search" />
            </div>
            <input
              v-model.trim="address.apt"
              placeholder="Apartment, suite, etc. (optional)"
              aria-label="Apartment"
            />
            <div class="co-fields-row co-city">
              <input
                v-model.trim="address.city"
                placeholder="City"
                aria-label="City"
                required
              />
              <select v-model="address.state" aria-label="State" required>
                <option disabled value="">State</option>
                <option v-for="st in states" :key="st">{{ st }}</option>
              </select>
              <input
                v-model.trim="address.zip"
                placeholder="ZIP code"
                aria-label="ZIP code"
                pattern="[0-9]{5}"
                maxlength="5"
                inputmode="numeric"
                required
              />
            </div>
            <div class="co-street">
              <input
                v-model="address.phone"
                placeholder="Phone"
                aria-label="Phone"
                type="tel"
              /><span title="Demo only. Use fictional details.">?</span>
            </div>
            <label class="co-check"
              ><input type="checkbox" v-model="news" />Text me with news and
              offers</label
            >
          </div>
        </template>
        <section v-else-if="step === 'shipping'">
          <h1>Shipping method</h1>
          <div class="co-methods">
            <label v-for="s in ['Standard', 'Express']" :key="s"
              ><input type="radio" v-model="shipping" :value="s" /><strong>{{
                s
              }}</strong>
              · {{ s === "Express" ? "1–2 days" : "3–4 days"
              }}<span>{{
                s === "Express" ? "$12.00" : cart.total >= 50 ? "FREE" : "$5.00"
              }}</span></label
            >
          </div>
        </section>
        <section v-else-if="step === 'payment'">
          <h1>Payment</h1>
          <p class="co-note">
            Demo checkout only. Use fictional details. No money will be charged.
          </p>
          <div class="co-methods">
            <template v-for="(m, i) in methods" :key="m">
              <template v-if="m !== 'Google Pay' || payment === m">
                <label
                  ><input v-model="payment" type="radio" :value="m" /><strong>{{
                    m
                  }}</strong
                  ><span v-if="i === 1" class="co-installments">
                    · Pay in full or in installments</span
                  >
                  <span v-if="!i" class="co-cards"
                    ><b>VISA</b><b aria-label="Mastercard"></b><b>AMEX</b
                    ><b>+5</b></span
                  >
                  <span v-else :class="'co-brand b' + i">{{
                    ["", "shop Pay", "Apple Pay", "PayPal", "Klarna", "G Pay"][
                      i
                    ]
                  }}</span></label
                >
                <div v-if="payment === m" class="co-panel">
                  <template v-if="!i">
                    <div class="co-mock">
                      Demo card •••• 4242
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                      >
                        <rect x="2" y="7" width="12" height="8" rx="2" />
                        <path d="M5 7V4a3 3 0 0 1 6 0v3" />
                      </svg>
                    </div>
                    <div class="co-fields-row">
                      <div class="co-mock">MM / YY</div>
                      <div class="co-mock">•••</div>
                    </div>
                    <div class="co-mock">
                      {{ delivery.name || "Demo cardholder" }}
                    </div>
                  </template>
                  <p v-else>
                    {{ m }} selected for simulation. No external account is
                    connected.
                  </p>
                  <label class="co-check"
                    ><input type="checkbox" v-model="billingSame" />Use shipping
                    address as billing address</label
                  >
                  <input
                    v-if="!billingSame"
                    v-model="billing"
                    placeholder="Demo billing address"
                    aria-label="Demo billing address"
                    required
                  />
                </div>
              </template>
            </template>
          </div>
          <label class="co-check co-save"
            ><input type="checkbox" v-model="save" />Save my demo payment
            preference for a faster checkout</label
          >
          <div class="co-demo">
            <select v-model="method" aria-label="Simulation result">
              <option value="approve">Demo approval</option>
              <option value="decline">Demo decline</option>
            </select>
            <label class="co-check"
              ><input v-model="confirmed" type="checkbox" />Confirm demo
              order</label
            >
          </div>
        </section>
        <p role="alert" v-if="error">{{ error }}</p>
        <button class="co-pay" :disabled="busy || !cart.count">
          {{
            step === "address"
              ? "Continue to shipping"
              : step === "shipping"
                ? "Continue to payment"
                : busy
                  ? "Processing…"
                  : "Pay now"
          }}
        </button>
        <NuxtLink
          class="back"
          :to="
            step === 'address'
              ? '/cart'
              : step === 'shipping'
                ? '/checkout/address'
                : '/checkout/shipping'
          "
          >‹ Return to
          {{
            step === "address"
              ? "cart"
              : step === "shipping"
                ? "delivery"
                : "shipping"
          }}</NuxtLink
        >
      </form>
      <NuxtLink class="co-terms" to="/terms">Terms and policies</NuxtLink>
    </div>
    <aside class="co-right" aria-label="Order summary">
      <div>
        <div v-for="line in cart.lines" :key="lineKey(line)" class="co-product">
          <NuxtLink
            :to="{ path: '/products/' + line.id, query: { color: line.color } }"
            ><DesignPreview
              v-if="line.design"
              :src="line.image"
              :title="line.title"
              :design="line.design"
            /><img v-else :src="line.image" :alt="line.title" /><b>{{
              line.quantity
            }}</b></NuxtLink
          >
          <div>
            {{ line.title }}<small>{{ line.color }}</small
            ><small v-if="line.design">{{ designLabel(line.design) }}</small
            ><span>Discounts may not apply to all items</span>
          </div>
          <MoneyText :amount="line.price * line.quantity" />
        </div>
        <form class="co-discount" @submit.prevent="apply">
          <input
            aria-label="Discount code or gift card"
            v-model="code"
            placeholder="Discount code or gift card"
          /><button :disabled="!code.trim()">Apply</button>
        </form>
        <p role="status" v-if="couponMessage">{{ couponMessage }}</p>
        <div class="co-tally">Subtotal <MoneyText :amount="cart.total" /></div>
        <div v-if="applied" class="co-tally">
          <button
            @click="
              applied = '';
              couponMessage = '';
            "
            aria-label="Remove discount"
          >
            STANLEY20 ×</button
          ><span>−<MoneyText :amount="amounts.discount" /></span>
        </div>
        <div class="co-tally">
          Shipping <span v-if="!shipping">Enter shipping address</span
          ><MoneyText v-else :amount="amounts.fee" />
        </div>
        <div class="co-tally co-total" aria-live="polite">
          Total
          <div><small>USD</small> <MoneyText :amount="amounts.total" /></div>
        </div>
        <p>Select communities receive an exclusive discount.</p>
        <button class="co-verify" @click="idNotice = !idNotice">
          Verify with ID<span>Me</span>
        </button>
        <p v-if="idNotice" role="status">
          Identity verification is unavailable in this demo. Use STANLEY20 to
          test a discount.
        </p>
      </div>
    </aside>
  </div>
</template>
<style scoped>
.steps {
  display: flex;
  gap: 10px;
  justify-content: space-between;
  margin-bottom: 16px;
}
.steps button {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  padding: 6px 0 10px;
  border-bottom: 2px solid transparent;
}
.steps button:disabled {
  color: #777;
}
.steps button[aria-current] {
  color: #111;
  opacity: 1;
  border-color: #111;
}
.steps span {
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  border: 1px solid;
}
.steps [aria-current] span {
  background: #111;
  color: white;
}
.recap {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 0 14px;
  margin: 18px 0 26px;
}
.recap > div {
  display: grid;
  grid-template-columns: 55px 1fr auto;
  gap: 8px;
  padding: 14px 0;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.recap > div + div {
  border-top: 1px solid #ddd;
}
.recap > div > span {
  color: #666;
}
.recap a,
.back {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.back {
  display: inline-block;
  margin-top: 20px;
}
@media (max-width: 430px) {
  .steps {
    gap: 4px;
    font-size: 12px;
  }
  .steps span {
    width: 19px;
    height: 19px;
  }
  .steps button {
    gap: 3px;
  }
}
</style>
