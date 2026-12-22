<script setup lang="ts">
import type { Category, Story } from "~/types";
const api = useMarket(),
  q = ref("");
useMeta(() => "Explore");
const { data, status, error, refresh } = await useAsyncData(
  "directory",
  async () => {
    const [cats, stories, brands] = await Promise.all([
      $fetch<Category[]>(api + "/categories"),
      $fetch<Story[]>(api + "/stories"),
      $fetch<string[]>(api + "/brands"),
    ]);
    return [
      ...brands.map((title) => ({ path: "/brands/" + title, title })),
      ...cats.map((c) => ({ path: "/collections/" + c.id, title: c.title })),
      ...stories,
    ];
  },
);
</script>
<template>
  <div class="wrap">
    <h1>Brands, collections & stories</h1>
    <TextBox v-model="q" placeholder="Filter directory" /><LoadState
      :failed="!!error"
      :pending="status === 'pending'"
      :empty="!data?.length"
      @retry="refresh()"
      ><div class="directory">
        <NuxtLink
          v-for="s in data?.filter((x) =>
            x.title.toLowerCase().includes(q.toLowerCase()),
          )"
          :key="s.path"
          no-prefetch
          :to="s.path"
          >{{ s.title }}</NuxtLink
        >
      </div></LoadState
    >
  </div>
</template>
