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
const { index, paused, move, hovering } = useRotation(alerts.length);
const nav = navigation.menus;
const activeMenu = computed(() => nav.find((menu) => menu.name === open.value));
const menuColumns = computed(() => {
  const menu = activeMenu.value;
  if (!menu) return [];
  if (menu.name === "Trending") return [menu.groups];
  return [
    menu.groups.slice(0, 1),
    menu.groups.slice(1, 3),
    menu.groups.slice(3, 5),
    menu.groups.slice(5),
  ];
});
const route = useRoute();
watch(
  () => route.path,
  () => (open.value = ""),
);
const hydrated = useState("mounted", () => false);
const member = computed(() => (hydrated.value ? auth.profile : null));
const initial = computed(() =>
  (member.value?.name.trim() || member.value?.email || "K")
    .charAt(0)
    .toUpperCase(),
);
const headerHidden = ref(false);
let previousScroll = 0;
function handleScroll() {
  const current = Math.max(0, window.scrollY);
  const delta = current - previousScroll;
  if (current < 48) headerHidden.value = false;
  else if (Math.abs(delta) > 4 && !ui.panel && !open.value)
    headerHidden.value = delta > 0;
  previousScroll = current;
}
onMounted(() => {
  previousScroll = window.scrollY;
  window.addEventListener("scroll", handleScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", handleScroll));
</script>
<template>
  <div
    class="notice spread"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
  >
    <button @click="paused = !paused" aria-label="Pause or play">
      <StoreIcon :name="paused ? 'play' : 'pause'" />
    </button>
    <div class="spread announcements">
      <button aria-label="Previous message" @click="move(-1)">
        <StoreIcon name="chevron-right" class="reverse-icon" />
      </button>
      <div class="notice-message">
        <Transition name="notice-crossfade"
          ><NuxtLink
            v-if="index !== 2"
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
          ><span v-else :key="index">{{ alerts[index] }}</span></Transition
        >
      </div>
      <button aria-label="Next message" @click="move(1)">
        <StoreIcon name="chevron-right" />
      </button>
    </div>
    <div class="row desktop notice-links">
      <NuxtLink to="/pages/rewards" class="club-link">
        <StoreIcon name="crown" /> Stanley 1913 Club
      </NuxtLink>
      <button
        class="account-initial"
        type="button"
        aria-haspopup="dialog"
        :aria-label="member ? 'My account' : 'Sign in'"
        @click="member ? (ui.panel = 'account') : navigateTo('/login')"
      >
        {{ initial }}
      </button>
      <NuxtLink to="/pages/contact-help-support">Support</NuxtLink>
      <button class="header-country" @click="ui.panel = 'region'">
        USA <StoreIcon name="chevron-down" />
        <img :src="navigation.flag" alt="United States" />
      </button>
    </div>
  </div>
  <header
    :class="{ 'header-scroll-hidden': headerHidden }"
    @mouseleave="open = ''"
    @keydown.esc="open = ''"
  >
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
          to="/customize/adventure-quencher-travel-tumbler-30-oz?color=Rose+Quartz+2.0"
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
        <span class="desktop search-prompt"
          ><StoreIcon name="search" :size="16" />What are you looking for?</span
        ><span class="mobile"
          ><StoreIcon name="search" :size="24"
        /></span></button
      ><button class="bag" aria-label="Shopping bag" @click="ui.panel = 'cart'">
        <StoreIcon name="bag" :size="24" /><sup v-if="hydrated && cart.count">{{
          cart.count
        }}</sup></button
      ><button class="mobile" aria-label="Menu" @click="ui.panel = 'menu'">
        <StoreIcon name="hamburger" :size="24" />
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
          <div
            v-for="(column, index) in menuColumns"
            :key="index"
            class="home-mega-column"
          >
            <section
              v-for="group in column"
              :key="group.title"
              :class="{
                'mega-colors': group.title === 'Shop by Color',
                'mega-sizes': group.title === 'Shop Popular Sizes',
              }"
            >
              <h3>{{ group.title }}</h3>
              <NuxtLink
                v-for="link in group.links"
                :key="link.title + link.to"
                :to="link.to"
              >
                <img
                  v-if="'icon' in link && link.icon"
                  class="mega-prime"
                  :src="link.icon"
                  :alt="link.title"
                />
                <template v-else
                  ><span
                    v-if="'color' in link && link.color"
                    class="mega-color-chip"
                    :style="{ backgroundColor: link.color }"
                  ></span
                  >{{ link.title }}</template
                >
              </NuxtLink>
            </section>
          </div>
        </div>
        <div
          class="home-mega-photos"
          :class="{ trending: activeMenu.name === 'Trending' }"
        >
          <NuxtLink
            v-for="item in activeMenu.images"
            :key="item.image"
            :to="item.to"
            ><img :src="item.image" :alt="item.title" /><span>{{
              item.title
            }}</span>
            <p>{{ item.copy }}</p>
            <u>Shop Now</u></NuxtLink
          >
        </div>
      </div></Transition
    >
  </header>
</template>
