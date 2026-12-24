<script setup lang="ts">
import { shipment, orderNumber, findOrder } from "~/lib/tracking";
import { lineKey, designLabel } from "~/lib/personalization";
useMeta(() => "Track My Order");
const user = useAuth(),
  route = useRoute();
const base = "/pages/order-tracking";
const reference = computed(() => orderNumber(route.query.order));
const input = ref(reference.value);
const invalid = ref(false);
watch(reference, (id) => {
  input.value = id;
  invalid.value = false;
});
const order = computed(() =>
  user.profile ? findOrder(user.orders, reference.value) : undefined,
);
const now = ref(Date.now());
let timer: ReturnType<typeof setInterval>;
onMounted(() => {
  timer = setInterval(() => (now.value = Date.now()), 60000);
});
onUnmounted(() => clearInterval(timer));
const progress = computed(() =>
  order.value ? shipment(order.value, now.value) : null,
);
const format = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const link = (id: string) => base + "?order=" + encodeURIComponent(id);
const login = computed(() => ({
  path: "/login",
  query: { next: reference.value ? link(reference.value) : base },
}));
function track() {
  const id = orderNumber(input.value);
  invalid.value = !/^[a-z0-9-]+$/.test(id);
  if (!invalid.value) return navigateTo(link(id));
}
</script>
<template>
  <article class="tracking">
    <nav><NuxtLink to="/">Stanley 1913</NuxtLink> / Order Tracking</nav>
    <h1>Track My Order</h1>
    <p>Demo shipping · No physical packages are sent.</p>
    <ClientOnly>
      <section v-if="!user.profile" class="sign">
        <h2>Find your shipment</h2>
        <p>Sign in to track orders placed with your classroom account.</p>
        <NuxtLink class="action" :to="login">Sign in to track</NuxtLink>
      </section>
      <template v-else>
        <form @submit.prevent="track">
          <label for="number">Order number</label>
          <div>
            <input
              id="number"
              v-model="input"
              maxlength="40"
              required
              placeholder="Enter your confirmation number"
              @input="invalid = false"
            />
            <button class="action">Track order</button>
          </div>
        </form>
        <p v-if="invalid" role="alert">
          Enter the order number shown on your confirmation.
        </p>
        <p v-else-if="reference && !order" role="alert">
          We couldn’t find this order in your account. Check the number or
          choose an order below.
        </p>
        <section v-else-if="order" class="result" aria-live="polite">
          <div class="summary">
            <div>
              <span>Order #{{ order.id }} · {{ order.shipping }}</span>
              <h2>{{ progress?.status ?? "Tracking unavailable" }}</h2>
              <p v-if="progress">
                {{ progress.delivered ? "Delivered" : "Estimated delivery" }} ·
                {{ format.format(progress.arrival) }}
              </p>
            </div>
            <NuxtLink :to="'/account/orders/' + order.id"
              >View order details</NuxtLink
            >
          </div>
          <ol v-if="progress">
            <li
              v-for="(step, i) in progress.steps"
              :key="step.label"
              :class="{ done: i <= progress.current }"
              :aria-current="i === progress.current ? 'step' : undefined"
            >
              <span aria-hidden="true">{{
                i <= progress.current ? "✓" : i + 1
              }}</span>
              <strong>{{ step.label }}</strong>
              <small
                >{{ i > progress.current ? "Est. " : ""
                }}{{ format.format(step.time) }}</small
              >
            </li>
          </ol>
          <div class="parcel">
            <div>
              <h3>Shipping to</h3>
              <p>
                {{ order.address.name }}<br />{{ order.address.street }}
                {{ order.address.apt }}<br />{{ order.address.city }}
                {{ order.address.state }} {{ order.address.zip }}
              </p>
            </div>
            <div>
              <h3>In this shipment</h3>
              <div
                class="line"
                v-for="item in order.items"
                :key="lineKey(item)"
              >
                <img :src="item.image" alt="" />
                <div>
                  {{ item.title
                  }}<small>{{ item.color }} · Qty {{ item.quantity }}</small
                  ><small v-if="item.design">{{
                    designLabel(item.design)
                  }}</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section v-if="user.orders.length" class="recent">
          <h2>Recent orders</h2>
          <NuxtLink
            v-for="o in user.orders.slice(0, 5)"
            :key="o.id"
            :to="link(o.id)"
            :aria-current="order?.id === o.id ? 'true' : undefined"
            @click="
              input = o.id;
              invalid = false;
            "
          >
            <strong>#{{ o.id }}</strong
            ><span>{{ o.date }}</span
            ><span>{{ shipment(o, now)?.status ?? "Unavailable" }} →</span>
          </NuxtLink>
          <NuxtLink class="all" to="/account/orders">View all orders</NuxtLink>
        </section>
        <p v-else>
          You haven’t placed an order yet.
          <NuxtLink to="/collections/all">Shop all</NuxtLink>
        </p>
      </template>
      <template #fallback><p>Checking your account…</p></template>
    </ClientOnly>
    <p>Need help? <NuxtLink to="/pages/contact">Contact us</NuxtLink></p>
  </article>
</template>
<style scoped>
.tracking {
  max-width: 1080px;
  padding: 24px 5% 80px;
  margin: auto;
  box-sizing: content-box;
  overflow-wrap: anywhere;
}
nav,
small {
  font-size: 14px;
}
.tracking a:not(.action) {
  text-decoration: underline;
  text-underline-offset: 4px;
}
h1 {
  font-size: clamp(38px, 5vw, 68px);
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin: 48px 0 10px;
}
h2 {
  font-size: clamp(24px, 3vw, 36px);
  letter-spacing: -0.035em;
  margin: 8px 0;
}
p {
  line-height: 1.6;
  margin: 8px 0 24px;
}
.sign,
form,
.summary {
  background: #f6f5f2;
  padding: clamp(20px, 3vw, 36px);
  border-radius: 12px;
  margin: 30px 0;
}
form div,
.summary,
.line,
.recent > a {
  display: flex;
  align-items: center;
  gap: 14px;
}
form div {
  margin-top: 10px;
}
label,
h3 {
  font-weight: 700;
}
input {
  flex: 1;
  min-width: 0;
  border: 1px solid #888;
  background: white;
  padding: 16px;
  font: inherit;
  border-radius: 5px;
}
.action {
  min-height: 52px;
  padding: 0 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.summary {
  background: #111;
  color: white;
  justify-content: space-between;
  flex-wrap: wrap;
}
.summary p {
  margin: 0;
}
ol {
  list-style: none;
  display: flex;
  padding: 0;
  margin: 42px 0;
}
li {
  position: relative;
  flex: 1;
  text-align: center;
  color: #696969;
}
li span {
  position: relative;
  display: grid;
  place-items: center;
  background: #eee;
  color: #555;
  width: 34px;
  height: 34px;
  margin: 0 auto 12px;
  border-radius: 50%;
}
li:not(:first-child):before {
  content: "";
  height: 2px;
  position: absolute;
  top: 16px;
  right: 50%;
  width: 100%;
  background: #ddd;
}
li.done:not(:first-child):before,
.done span {
  background: #264d38;
  color: white;
}
.done {
  color: #183625;
}
li span {
  z-index: 1;
}
small {
  display: block;
  margin-top: 5px;
  color: #626262;
}
.parcel {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 30px;
  border-block: 1px solid #ddd;
  padding: 24px 0;
}
.line img {
  width: 68px;
  height: 68px;
  object-fit: contain;
  background: #f7f7f7;
  border-radius: 6px;
}
.line {
  margin-top: 12px;
}
.recent {
  margin: 36px 0;
}
.recent > a {
  border-bottom: 1px solid #ddd;
  padding: 16px 0;
  justify-content: space-between;
  flex-wrap: wrap;
}
.recent > a:not(.all) {
  text-decoration: none;
}
.recent > a:hover,
.recent [aria-current] {
  background: #f6f6f6;
}
[role="alert"] {
  color: #952112;
}
@media (max-width: 720px) {
  form div,
  ol {
    flex-direction: column;
    align-items: stretch;
  }
  .parcel {
    grid-template-columns: 1fr;
    gap: 0;
  }
  li {
    text-align: left;
    padding: 0 0 26px 52px;
  }
  li span {
    position: absolute;
    left: 0;
  }
  li:not(:first-child):before {
    left: 16px;
    top: auto;
    bottom: 100%;
    width: 2px;
    height: 100%;
  }
  .recent > a {
    font-size: 14px;
    gap: 6px;
  }
}
</style>
