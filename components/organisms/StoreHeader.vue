<script setup lang="ts">
const ui = useUi(),
  auth = useAuth(),
  cart = useCart(),
  open = ref("");
const alerts = [
  "Shop New Arrivals",
  "Free delivery from $50",
  "Find your holiday gift",
];
const { index, paused, move } = useRotation(alerts.length);
const nav: Record<string, string[]> = {
  Shop: [
    "tumblers",
    "water-bottles",
    "quenchers",
    "barware",
    "bags-backpacks-totes",
  ],
  Trending: [
    "new-arrivals",
    "best-selling-products",
    "holiday-collection",
    "vitalize-collection",
  ],
  Customize: ["black", "blue", "assembly-collection"],
};
const route = useRoute();
watch(
  () => route.path,
  () => (open.value = ""),
);
const hydrated = useState("mounted", () => false);
</script>
<template>
  <header @mouseleave="open = ''" @keydown.esc="open = ''">
    <div class="notice spread">
      <button @click="paused = !paused" aria-label="Pause or play">
        {{ paused ? "▶" : "Ⅱ" }}
      </button>
      <div class="spread announcements">
        <button aria-label="Previous message" @click="move(-1)">‹</button
        ><Transition name="fade" mode="out-in"
          ><NuxtLink
            class="link"
            :key="index"
            :to="
              [
                '/collections/new-arrivals',
                '/help',
                '/pages/holiday-gift-guide',
              ][index]
            "
            >{{ alerts[index] }}</NuxtLink
          ></Transition
        ><button aria-label="Next message" @click="move(1)">›</button>
      </div>
      <div class="row desktop">
        <button
          @click="auth.profile ? navigateTo('/account') : (ui.panel = 'login')"
        >
          ♛
          {{
            hydrated && auth.profile ? "My account" : "Join the Club"
          }}</button
        ><NuxtLink to="/help">Support</NuxtLink
        ><button @click="ui.panel = 'region'">USA ﹀ 🇺🇸</button>
      </div>
    </div>
    <div class="nav row">
      <NuxtLink to="/"><BrandMark /></NuxtLink>
      <nav class="desktop row">
        <button
          v-for="(_, key) in nav"
          :key="key"
          @mouseenter="open = key"
          @focus="open = key"
          @click="open = key"
        >
          {{ key }}</button
        ><NuxtLink @mouseenter="open = ''" to="/sale">Sale</NuxtLink
        ><NuxtLink class="ribbon" to="/pages/holiday-gift-guide"
          >Holiday Gift Guide</NuxtLink
        >
      </nav>
      <button
        class="finder"
        @click="
          ui.panel = 'search';
          open = '';
        "
        aria-label="Search"
      >
        <span class="desktop">Search</span><span class="mobile">⚲</span></button
      ><button class="bag" aria-label="Shopping bag" @click="ui.panel = 'cart'">
        <BagIcon /><sup v-if="hydrated && cart.count">{{
          cart.count
        }}</sup></button
      ><button class="mobile" aria-label="Menu" @click="ui.panel = 'menu'">
        ☰
      </button>
    </div>
    <nav class="mobile chips">
      <NuxtLink to="/collections/holiday-collection"
        >Holiday Collection</NuxtLink
      ><NuxtLink to="/collections/new-arrivals">New arrivals</NuxtLink
      ><NuxtLink to="/sale">Gifts</NuxtLink>
    </nav>
    <Transition name="drop"
      ><div class="mega desktop" v-if="open">
        <div>
          <h2>{{ open }}</h2>
          <NuxtLink
            v-for="key in nav[open]"
            :key="key"
            :to="'/collections/' + key"
            >{{ key.replaceAll("-", " ") }}</NuxtLink
          ><NuxtLink class="link" to="/explore">View all</NuxtLink>
        </div>
        <NuxtLink
          v-for="(src, i) in [
            'fa16db2b1a16488249af',
            '031e4754c2ad82b73638',
            '45ab4e465d919e8b0d8c',
          ]"
          :key="src"
          :to="'/collections/' + nav[open][i]"
          ><PhotoFrame :src="'/media/' + src + '.jpg'" :alt="nav[open][i]"
        /></NuxtLink></div
    ></Transition>
  </header>
</template>
