<script setup lang="ts">
import type { Feature, Story } from "~/types";
import { companyPage } from "~/lib/company";
const route = useRoute(),
  api = useMarket();
const { data, error, status, refresh } = await useFetch<Feature>("/story", {
  baseURL: api,
  query: { path: computed(() => route.path) },
});
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
const page = computed(() => companyPage(route.path));
const feed = computed(
  () => page.value?.feed || (route.path.match(/^\/blogs\/([^/]+)$/)?.[1] ?? ""),
);
const archive = await useAsyncData(
  () => "articles-" + feed.value,
  async () => {
    if (!feed.value) return [];
    const prefix = "/blogs/" + feed.value + "/";
    return (await $fetch<Story[]>(api + "/stories")).filter((s) =>
      s.path.startsWith(prefix),
    );
  },
);
useMeta(() => page.value?.title || data.value?.title || "Story");
const kind = computed(() => route.path.split("/")[1]);
const destination = computed(() => {
  if (kind.value === "blogs")
    return route.path.split("/").slice(0, 3).join("/");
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
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    @retry="refresh()"
    ><CompanySection
      v-if="data && (page || feed)"
      :key="route.path"
      :content="
        page ?? {
          title: data.title,
          intro: 'Explore the journal.',
          sections: [],
        }
      "
      :story="data"
      :articles="archive.data.value ?? []"
      :pending="archive.status.value === 'pending'"
      :failed="!!archive.error.value"
      @retry="archive.refresh()"
    />
    <article v-else-if="data" class="wrap story">
      <small>{{ kind === "blogs" ? "STANLEY JOURNAL" : "STANLEY 1913" }}</small>
      <h1>{{ data.title }}</h1>
      <p v-if="kind === 'blogs'">
        <NuxtLink class="link" :to="destination"
          >← Back to the archive</NuxtLink
        >
      </p>
      <p v-else>{{ summary }}</p>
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
        kind === "blogs"
          ? "More stories"
          : destination === "/search"
            ? "Shop all"
            : "Explore " + destination.split("/").pop()?.replaceAll("-", " ")
      }}</NuxtLink>
    </article></LoadState
  >
</template>
