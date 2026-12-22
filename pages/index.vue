<script setup lang="ts">
import type { Home } from "~/types";
useMeta(() => "Drinkware & outdoor gear");
const { data, error, status, refresh } = await useFetch<Home>("/home", {
  baseURL: useMarket(),
});
const sections = ["tumblers", "quenchers", "water-bottles"];
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    :empty="!data?.banners.length"
    @retry="refresh()"
    ><div v-if="data">
      <HeroBanner
        first
        :banner="data.banners[0]"
        title="Gifts for the road"
        copy="A little more time together.&#10;Find a travel companion for the holidays."
        to="/pages/holiday-gift-guide"
      />
      <StoreCarousel class="holiday-carousel" title="Holiday favorites">
        <NuxtLink
          v-for="(src, i) in data.tiles"
          :key="src"
          :to="'/collections/' + sections[i]"
        >
          <PhotoFrame :src="src" :alt="sections[i]" />{{
            sections[i].replace("-", " ")
          }}
        </NuxtLink>
      </StoreCarousel>
      <HeroBanner
        :banner="data.banners[1]"
        title="Winter essentials"
        copy="Take your pick for a day outdoors."
        to="/collections/new-arrivals"
      /><ProductGrid
        class="wrap"
        rail
        title="Explore colors"
        :items="data.picks"
      /><HeroBanner
        :banner="data.banners[2]"
        title="Gifts to share"
        copy="Make a shared adventure even more memorable."
        to="/sale"
      />
      <ProductGrid
        v-if="data.gifts?.length"
        class="wrap"
        rail
        title="Gifts under $50"
        :items="data.gifts"
      />
      <section class="wrap home-services" aria-label="Shopping help">
        <NuxtLink to="/pages/holiday-gift-guide"
          ><h3>Find a gift</h3>
          <p>Browse gift ideas</p></NuxtLink
        >
        <NuxtLink to="/help"
          ><h3>Delivery options</h3>
          <p>See shipping information</p></NuxtLink
        >
        <NuxtLink to="/returns"
          ><h3>Returns</h3>
          <p>Review the return policy</p></NuxtLink
        >
        <NuxtLink to="/contact"
          ><h3>Customer support</h3>
          <p>Get help with your order</p></NuxtLink
        >
      </section>
    </div></LoadState
  >
</template>
