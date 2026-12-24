<script setup lang="ts">
import type { Home, HomeLayout } from "~/types";
import fallbackLayout from "~/server-api/data/home-layout.json";
useMeta(() => "Drinkware & outdoor gear");
const { data } = await useFetch<Home>("/home", { baseURL: useMarket() });
const layout = computed<HomeLayout>(() => data.value?.layout ?? fallbackLayout);
</script>
<template>
  <div class="stanley-home">
    <nav class="home-promo-nav" aria-label="Gift categories">
      <NuxtLink v-for="link in layout.promos" :key="link.to" :to="link.to">{{
        link.title
      }}</NuxtLink>
    </nav>
    <HomeCampaign :banner="layout.heroes[0]" first />
    <HomeCarousel
      :title="layout.teasers[0].title"
      mode="teaser"
      :count="layout.teasers[0].items.length"
    >
      <NuxtLink
        v-for="(item, i) in layout.teasers[0].items"
        :key="i"
        :to="item.to"
        class="home-teaser-image"
        ><img :src="item.image" :alt="item.title" loading="eager"
      /></NuxtLink>
    </HomeCarousel>
    <HomeCampaign :banner="layout.heroes[1]" />
    <HomeFeature :feature="layout.feature" />
    <HomeCampaign :banner="layout.heroes[2]" />
  </div>
</template>
