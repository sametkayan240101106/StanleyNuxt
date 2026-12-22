<script setup lang="ts">
import type { Detail } from "~/types";
const route = useRoute(),
  api = useMarket(),
  slide = ref(0),
  catalog = useCatalog();
const { data, status, error, refresh } = await useFetch<Detail>(
  () => api + "/products/" + route.params.id,
);
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
useMeta(() => data.value?.product.title || "Product");
watch(
  data,
  (v) => {
    slide.value = 0;
    if (v) catalog.visit(v.product);
  },
  { immediate: true },
);
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    @retry="refresh()"
    ><div v-if="data" class="wrap" :key="data.product.id">
      <NuxtLink class="link" to="/search">Shop</NuxtLink> /
      {{ data.product.title }}
      <div class="detail">
        <ProductGallery
          :images="data.product.gallery"
          :title="data.product.title"
          v-model="slide"
        /><ProductBuy
          :item="data.product"
          @select="slide = $event % data!.product.gallery.length"
        />
      </div>
      <ProductGrid rail :items="data.related">Similar products</ProductGrid
      ><ClientOnly><ReviewPanel :item="data.product" /></ClientOnly></div
  ></LoadState>
</template>
