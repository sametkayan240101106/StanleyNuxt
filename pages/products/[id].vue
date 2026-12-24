<script setup lang="ts">
import type { Detail, Category } from "~/types";
import { designChoices } from "~/lib/personalization";
const route = useRoute(),
  api = useMarket(),
  catalog = useCatalog();
const { data, status, error, refresh } = await useFetch<Detail>(
  () => api + "/products/" + route.params.id,
);
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
useMeta(() => data.value?.product.title || "Product");
const { data: collection } = await useFetch<Category>(
  "/categories/stanley-create-custom",
  { baseURL: api },
);
const customColors = computed(() =>
  data.value
    ? designChoices(
        data.value,
        !!collection.value?.items.includes(data.value.product.id),
      ).map((v) => v.color)
    : [],
);
watch(
  data,
  (v) => {
    if (v) catalog.visit(v.product);
  },
  { immediate: true },
);
</script>
<template>
  <div>
    <LoadState
      :failed="!!error"
      :pending="status === 'pending'"
      @retry="refresh()"
    >
      <ProductDetail
        v-if="data"
        :key="data.product.id"
        v-bind="data"
        :custom-colors="customColors"
      />
    </LoadState>
  </div>
</template>
