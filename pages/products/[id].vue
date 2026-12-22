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
    const color = String(route.query.color || "");
    const image = v?.product.variants?.find(
      (variant) => variant.color === color,
    )?.image;
    slide.value =
      image && v ? Math.max(0, v.product.gallery.indexOf(image)) : 0;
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
        /><ProductBuy :item="data.product" @select="slide = $event" />
      </div>
      <ProductGrid
        rail
        title="Similar products"
        :items="data.related"
      /><ClientOnly><ReviewPanel :item="data.product" /></ClientOnly></div
  ></LoadState>
</template>
