<script setup lang="ts">
import type { CatalogResult } from "~/types";
const route = useRoute(),
  api = useMarket(),
  title = computed(() => "Shop all");
useMeta(() => title.value);
const { data, error, status, refresh } = await useAsyncData(
  () => route.fullPath.split("#")[0],
  async () => {
    const result = await $fetch<CatalogResult>(api + "/search", {
      query: {
        ...route.query,
        category: "",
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
