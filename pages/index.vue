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
    <HomeCarousel
      :title="layout.teasers[1].title"
      mode="teaser"
      :count="layout.teasers[1].items.length"
    >
      <NuxtLink
        v-for="(item, i) in layout.teasers[1].items"
        :key="i"
        :to="item.to"
        class="home-teaser-image"
        ><img :src="item.image" :alt="item.title" loading="eager"
      /></NuxtLink>
    </HomeCarousel>
    <section class="home-lifestyle" aria-label="Holiday gift guides">
      <NuxtLink v-for="item in layout.lifestyle" :key="item.to" :to="item.to">
        <div class="home-lifestyle-media">
          <img :src="item.image" :alt="item.title" loading="eager" />
        </div>
        <div class="home-lifestyle-copy">
          <small>Holiday Gift Guides</small>
          <h2>{{ item.title }}</h2>
        </div>
      </NuxtLink>
    </section>
    <HomeCampaign :banner="layout.heroes[2]" />
    <HomeCarousel
      title="Gifts under $50"
      mode="products"
      shop-all="/collections/gifts-under-50"
      :count="layout.cards.length"
    >
      <HomeGiftCard v-for="(card, i) in layout.cards" :key="i" :card="card" />
    </HomeCarousel>
    <section class="home-easy-gifting" aria-label="Easy Gifting">
      <h2>Easy Gifting</h2>
      <div class="home-easy-grid">
        <article v-for="item in layout.services" :key="item.title">
          <img :src="item.image" alt="" loading="lazy" />
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.copy }}</p>
          </div>
        </article>
      </div>
    </section>
    <HomeTicker :image="layout.ticker" />
  </div>
</template>
