<script setup lang="ts">
import type { Category, Detail } from "~/types";
import { designChoices } from "~/lib/personalization";
const route = useRoute(),
  api = useMarket();
const { data, error, status, refresh } = await useAsyncData(
  () => "studio-" + route.params.id,
  async () => {
    const [detail, collection] = await Promise.all([
      $fetch<Detail>(api + "/products/" + route.params.id),
      $fetch<Category>(api + "/categories/stanley-create-custom"),
    ]);
    return {
      product: detail.product,
      options: designChoices(
        detail,
        collection.items.includes(detail.product.id),
      ),
    };
  },
);
useMeta(() => "Customize " + (data.value?.product.title || "Stanley"));
</script>
<template>
  <div class="studio-wrap">
    <LoadState
      :failed="!!error"
      :pending="status === 'pending'"
      @retry="refresh()"
    >
      <DesignStudio
        v-if="data?.options.length"
        :key="data.product.id"
        v-bind="data"
      />
      <section v-else>
        <h1>Customization unavailable</h1>
        <NuxtLink class="link" to="/collections/stanley-create-custom"
          >Explore customizable products</NuxtLink
        >
      </section>
    </LoadState>
  </div>
</template>
<style scoped>
.studio-wrap {
  max-width: 1440px;
  margin: auto;
  padding: 24px 5% 64px;
}
</style>
