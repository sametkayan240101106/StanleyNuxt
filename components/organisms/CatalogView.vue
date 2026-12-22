<script setup lang="ts">
import type { Product, Result } from "~/types";
defineProps<{ result: Result<Product>; title: string; brands: string[] }>();
const route = useRoute(),
  router = useRouter(),
  show = ref(false),
  term = ref(String(route.query.q || ""));
const page = computed(() => Number(route.query.page) || 1);
function filter(key: string, value: string | number) {
  router.push({ query: { ...route.query, page: "1", [key]: String(value) } });
  show.value = false;
}
function value(e: Event) {
  return (e.target as HTMLSelectElement).value;
}
watch(
  () => route.query.q,
  (v) => (term.value = String(v || "")),
);
</script>
<template>
  <section class="wrap">
    <div class="quick">
      <NuxtLink
        v-for="id in [
          'tumblers',
          'water-bottles',
          'bags-backpacks-totes',
          'barware',
          'quenchers',
        ]"
        :key="id"
        :to="'/collections/' + id"
        ><StatusPill>{{ id.replaceAll("-", " ") }}</StatusPill></NuxtLink
      >
    </div>
    <h1>{{ title }}</h1>
    <SearchBox
      v-if="route.path === '/search'"
      v-model="term"
      @search="filter('q', term)"
    />
    <div class="spread toolbar">
      <button @click="show = !show">☷ Filters</button
      ><span>{{ result.total }} items</span
      ><select
        aria-label="Sort by"
        :value="route.query.sort || ''"
        @change="filter('sort', value($event))"
      >
        <option value="">Featured</option>
        <option value="asc">Price ↑</option>
        <option value="desc">Price ↓</option>
      </select>
    </div>
    <Transition name="drop"
      ><div v-if="show" class="filters box stack">
        <button @click="show = false">Close ×</button
        ><FieldLabel
          >Brand<select
            class="field"
            :value="route.query.brand || ''"
            @change="filter('brand', value($event))"
          >
            <option value="">All brands</option>
            <option v-for="b in brands" :key="b">{{ b }}</option>
          </select></FieldLabel
        ><FieldLabel
          >Maximum price<select
            class="field"
            :value="route.query.max || 500"
            @change="filter('max', value($event))"
          >
            <option value="500">All</option>
            <option v-for="m in [25, 50, 75]" :key="m" :value="m">
              ${{ m }}
            </option>
          </select></FieldLabel
        ><button class="link" @click="router.push({ query: {} })">
          Clear all
        </button>
      </div></Transition
    ><LoadState :empty="!result.data.length"
      ><ProductGrid :items="result.data" /><PageControls
        :total="result.total"
        :page="page"
        @move="filter('page', $event)"
    /></LoadState>
  </section>
</template>
