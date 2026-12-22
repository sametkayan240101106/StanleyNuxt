<script setup lang="ts">
import type { Story } from "~/types";
const route = useRoute(),
  api = useMarket();
const { data, error, status, refresh } = await useFetch<Story>("/story", {
  baseURL: api,
  query: { path: computed(() => route.path) },
});
if (error.value?.statusCode === 404) throw createError({ statusCode: 404 });
useMeta(() => data.value?.title || "Story");
</script>
<template>
  <LoadState
    :failed="!!error"
    :pending="status === 'pending'"
    @retry="refresh()"
    ><article v-if="data" class="wrap story">
      <h1>{{ data.title }}</h1>
      <p>
        Explore our {{ data.title }} selection. Discover drinkware for early
        starts, lunch breaks and trips away.
      </p>
      <div class="rail">
        <img
          v-for="src in data.images"
          :key="src"
          :src="src"
          :alt="data.title"
        />
      </div>
      <NuxtLink
        class="action"
        :to="
          route.path.includes('holiday')
            ? '/collections/holiday-collection'
            : '/search'
        "
        >Explore the collection</NuxtLink
      >
    </article></LoadState
  >
</template>
