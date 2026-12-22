<script setup lang="ts">
import navigation from "~/server-api/data/store-navigation.json";
const ui = useUi(),
  auth = useAuth(),
  cart = useCart(),
  open = ref("");
const alerts = [
  "Shop New Arrivals",
  "Free Standard Shipping Over $50",
  "Welcome to Stanley 1913 | A Brand of PMI",
];
const { index, paused, move } = useRotation(alerts.length);
const nav = navigation.menus;
const activeMenu = computed(() => nav.find((menu) => menu.name === open.value));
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
                '/collections/new-arrivals',
                '/about',
              ][index]
            "
            >{{ alerts[index] }}</NuxtLink
          ></Transition
        ><button aria-label="Next message" @click="move(1)">›</button>
      </div>
      <div class="row desktop">
        <button
          @click="navigateTo(auth.profile ? '/account' : '/pages/rewards')"
        >
          ♛
          {{
            hydrated && auth.profile ? "My account" : "Join the Club"
          }}</button
        ><NuxtLink to="/pages/contact-help-support">Support</NuxtLink
        ><button class="header-country" @click="ui.panel = 'region'">
          USA ﹀ <img :src="navigation.flag" alt="United States" />
        </button>
      </div>
    </div>
    <div class="nav row">
      <NuxtLink to="/"><BrandMark /></NuxtLink>
      <nav class="desktop row">
        <button
          v-for="menu in nav"
          :key="menu.name"
          @mouseenter="open = menu.name"
          @focus="open = menu.name"
          @click="open = menu.name"
        >
          {{ menu.name }}</button><NuxtLink
          @mouseenter="open = ''"
          to="/collections/stanley-create-custom"
          >Customize</NuxtLink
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
      ><div class="home-mega desktop" v-if="activeMenu">
        <div
          class="home-mega-groups"
          :class="{ trending: activeMenu.name === 'Trending' }"
        >
          <section v-for="group in activeMenu.groups" :key="group.title">
            <h3>{{ group.title }}</h3>
            <NuxtLink
              v-for="link in group.links"
              :key="link.title + link.to"
              :to="link.to"
              >{{ link.title }}</NuxtLink
            >
          </section>
        </div>
        <div class="home-mega-photos">
          <NuxtLink
            v-for="item in activeMenu.images"
            :key="item.image"
            :to="item.to"
            ><img :src="item.image" :alt="item.title" /><span>{{
              item.title || "Shop Now"
            }}</span></NuxtLink
          >
        </div>
      </div></Transition
    >
  </header>
</template>
