<script setup lang="ts">
import type { Result, Product } from "~/types";
const route = useRoute(),
  api = useMarket(),
  title = computed(() => "Shop all");
useMeta(() => title.value);
const { data, error, status, refresh } = await useAsyncData(
  () => route.fullPath.split("#")[0],
  async () => {
    const [result, brands] = await Promise.all([
      $fetch<Result<Product>>(api + "/search", {
        query: {
          ...route.query,
          category: "",
          brand: route.query.brand,
          limit: 12,
        },
      }),
      $fetch<string[]>(api + "/brands"),
    ]);
    return { result, brands };
  },
);
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    @retry="refresh()"
    ><CatalogView v-if="data" :title="title" v-bind="data"
  /></LoadState>
</template>
