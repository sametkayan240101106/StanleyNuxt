<script setup lang="ts">
import type { Feature } from "~/types";
const route = useRoute(),
  api = useMarket(),
  selected = ref(0);
const { data, error, status, refresh } = await useFetch<Feature>("/story", {
  baseURL: api,
  query: { path: computed(() => route.path) },
});
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
useMeta(() => data.value?.title || "Story");
const kind = computed(() => route.path.split("/")[1]);
const destination = computed(() => {
  const map = [
    ["tracking", "/account/orders"],
    ["terms", "/terms"],
    ["contact", "/contact"],
    ["warranty", "/returns"],
    ["faq", "/help"],
    ["privacy", "/privacy"],
    ["cookie", "/privacy"],
    ["site-map", "/explore"],
    ["rewards", "/account"],
    ["club", "/account"],
    ["refer", "/register"],
    ["holiday", "/collections/holiday-collection"],
    ["about", "/about"],
    ["locator", "/explore"],
    ["blog", "/explore"],
  ];
  return map.find(([token]) => route.path.includes(token))?.[1] || "/search";
});
const summary = computed(() => {
  const links: Record<string, string> = {
    "/privacy":
      "Your practice profile belongs to your local emulator account. No personal details are required to browse.",
    "/terms":
      "This classroom preview uses sample prices and simulated shipping. No orders are fulfilled.",
    "/account/orders":
      "Sign in to review a demo purchase, its delivery option and order reference.",
    "/contact":
      "For help with this exercise keep your demo order number handy.",
    "/returns":
      "Review the practice return process and how to make changes before checkout.",
    "/help": "Explore answers about account access and product selection.",
    "/account":
      "Sign in to revisit favorite designs, write reviews and track demo orders.",
    "/register":
      "Create a practice account to start a shared wish list exercise.",
    "/explore": "Browse the local index by topic, collection or brand.",
    "/about": "Learn about the educational project behind this storefront.",
  };
  return (
    links[destination.value] || "Pick a finish and explore the collection."
  );
});
watch(
  () => route.path,
  () => (selected.value = 0),
);
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    @retry="refresh()"
    ><article v-if="data" class="wrap story">
      <template
        v-if="route.path === '/pages/holiday-gift-guide' && data.picks?.length"
        ><h1>Holiday Gift Guide</h1>
        <section class="gift">
          <div>
            <h2>Shop by color</h2>
            <p>Choose a gift for every shade of winter.</p>
            <div class="chips">
              <button
                v-for="(p, i) in data.picks"
                :key="p.id"
                :aria-label="p.title"
                :aria-pressed="i === selected"
                @click="selected = i"
              >
                <PhotoFrame :src="p.gallery[0]" :alt="p.title" />
              </button>
            </div>
            <NuxtLink
              class="action"
              :to="'/products/' + data.picks[selected].id"
              >{{ data.picks[selected].title }}</NuxtLink
            >
          </div>
          <Transition name="fade" mode="out-in"
            ><PhotoFrame
              :key="selected"
              :src="data.picks[selected].gallery[0]"
              :alt="data.picks[selected].title"
          /></Transition></section
      ></template>
      <template v-else
        ><small>{{
          kind === "blogs" ? "STANLEY JOURNAL" : "STANLEY 1913"
        }}</small>
        <h1>{{ data.title }}</h1>
        <p>{{ summary }}</p></template
      >
      <ProductGrid
        v-if="data.picks?.length"
        rail
        title="Featured pieces"
        :items="data.picks"
      />
      <div v-if="data.images.length" class="storyImages">
        <NuxtLink
          v-for="(src, i) in data.images"
          :key="src"
          :to="data.links?.[i]?.path || destination"
          ><img :src="src" :alt="data.title" loading="lazy"
        /></NuxtLink>
      </div>
      <div class="directory">
        <NuxtLink v-for="link in data.links" :key="link.path" :to="link.path"
          >{{ link.title }} ↗</NuxtLink
        >
      </div>
      <NuxtLink class="action" :to="destination">{{
        destination === "/search"
          ? "Shop all"
          : "Explore " + destination.split("/").pop()?.replaceAll("-", " ")
      }}</NuxtLink>
    </article></LoadState
  >
</template>
