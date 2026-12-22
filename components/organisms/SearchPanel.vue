<script setup lang="ts">
import type { Product } from "~/types";
const q = ref(""),
  term = useDebounced(q),
  api = useMarket();
const { data, error, status, refresh } = useFetch<Product[]>("/suggest", {
  baseURL: api,
  query: { q: term },
});
const ui = useUi();
function search() {
  ui.panel = "";
  navigateTo({ path: "/search", query: { q: q.value } });
}
</script>
<template>
  <section class="stack">
    <h2>Search</h2>
    <SearchBox v-model="q" @search="search" /><LoadState
      :pending="status === 'pending'"
      :failed="!!error"
      :empty="!data?.length"
      @retry="refresh()"
      ><NuxtLink
        class="line"
        v-for="item in data"
        :key="item.id"
        :to="'/products/' + item.id"
        ><PhotoFrame :alt="item.title" :src="item.gallery[0]" />{{ item.title
        }}<MoneyText :amount="item.price" /></NuxtLink
    ></LoadState>
  </section>
</template>
