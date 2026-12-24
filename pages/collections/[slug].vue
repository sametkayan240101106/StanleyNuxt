<script setup lang="ts">
import type { CatalogResult } from "~/types";
const route = useRoute(),
  api = useMarket(),
  title = computed(() =>
    String(route.params.slug)
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
  );
useMeta(() => title.value);
const { data, error, status, refresh } = await useAsyncData(
  () => route.fullPath.split("#")[0],
  async () => {
    const result = await $fetch<CatalogResult>(api + "/products", {
      query: {
        ...route.query,
        category: String(route.params.slug),
        brand: route.query.brand,
        limit: 12,
      },
    });
    return { result };
  },
);
</script>
<template>
  <div>
    <LoadState
      :failed="!!error"
      :pending="status === 'pending'"
      @retry="refresh()"
      ><CatalogView v-if="data" :title="title" v-bind="data"
    /></LoadState>
  </div>
</template>
