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
      <section class="holiday">
        <h2>
          Holiday<br />
          favorites
        </h2>
        <NuxtLink
          v-for="(src, i) in data.tiles"
          :key="src"
          :to="'/collections/' + sections[i]"
          ><PhotoFrame :src="src" :alt="sections[i]" />{{
            sections[i].replace("-", " ")
          }}</NuxtLink
        >
      </section>
      <HeroBanner
        :banner="data.banners[1]"
        title="Winter essentials"
        copy="Take your pick for a day outdoors."
        to="/collections/new-arrivals"
      /><ProductGrid class="wrap" rail :items="data.picks"
        >In the spotlight</ProductGrid
      ><HeroBanner
        :banner="data.banners[2]"
        title="Out of office"
        copy="Pack for the long weekend."
        to="/sale"
      /></div
  ></LoadState>
</template>
