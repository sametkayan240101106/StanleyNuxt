<script setup lang="ts">
import type { Result, Product } from "~/types";
const route = useRoute(),
  api = useMarket(),
  title = computed(() => String(route.params.slug).replaceAll("-", " "));
useMeta(() => title.value);
const { data, error, status, refresh } = await useAsyncData(
  () => route.fullPath.split("#")[0],
  async () => {
    const [result, brands] = await Promise.all([
      $fetch<Result<Product>>(api + "/products", {
        query: {
          ...route.query,
          category: String(route.params.slug),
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
