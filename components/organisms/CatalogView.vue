<script setup lang="ts">
import type { CatalogFilters as Filters, CatalogResult } from "~/types";
defineProps<{ result: CatalogResult; title: string }>();
const route = useRoute(),
  router = useRouter(),
  show = ref(false),
  term = ref(String(route.query.q || ""));
const page = computed(() => Number(route.query.page) || 1);
function filter(key: string, value: string | number) {
  router.push({
    query: {
      ...route.query,
      page: "1",
      [key]: value === "" ? undefined : String(value),
    },
  });
  show.value = false;
}
function apply(filters: Filters) {
  const query: typeof route.query = { ...route.query, page: "1" };
  for (const [key, values] of Object.entries(filters)) {
    if (values.length) query[key] = values.join("~");
    else delete query[key];
  }
  show.value = false;
  router.push({ query });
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
  <section class="catalog">
    <nav class="catalog-path" aria-label="Breadcrumb">
      <NuxtLink to="/">Stanley 1913</NuxtLink> /
      <NuxtLink to="/collections/all">Shop Stanley 1913 Products</NuxtLink> /
      <NuxtLink :to="route.path" aria-current="page">{{ title }}</NuxtLink>
    </nav>
    <template v-if="result.collection?.image">
      <div class="collection-intro">
        <div>
          <small>STANLEY 1913</small>
          <h1>{{ result.collection.title }}</h1>
          <p>{{ result.collection.note }}</p>
        </div>
        <img :src="result.collection.image" :alt="result.collection.title" />
      </div>
      <h2 v-if="result.collection.similar" class="collection-related">
        Similar styles
      </h2>
    </template>
    <h1 v-else>{{ result.collection?.title || title }}</h1>
    <SearchBox
      v-if="route.path === '/search'"
      v-model="term"
      @search="filter('q', term)"
    />
    <div class="catalog-tools">
      <span aria-live="polite"
        >{{ result.total }}
        {{ result.total === 1 ? "Product" : "Products" }}</span
      >
      <button type="button" :aria-expanded="show" @click="show = !show">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 5h10M3 11h10" stroke="currentColor" />
          <circle cx="3" cy="5" r="1.5" />
          <circle cx="13" cy="11" r="1.5" />
        </svg>
        Filter
      </button>
      <label
        ><strong>Sort by:</strong>
        <select
          aria-label="Sort by"
          :value="route.query.sort || ''"
          @change="filter('sort', value($event))"
        >
          <option value="">Relevance</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
        <StoreIcon name="chevron-down" :size="12" />
      </label>
    </div>
    <CatalogFilters
      v-if="show"
      :rows="result.facets"
      @close="show = false"
      @apply="apply"
    /><LoadState :empty="!result.data.length"
      ><ProductGrid :items="result.data" /><PageControls
        :total="result.total"
        :page="page"
        @move="filter('page', $event)"
    /></LoadState>
  </section>
</template>
<style scoped>
.collection-intro {
  display: grid;
  grid-template-columns: 1fr 42%;
  align-items: center;
  background: #f6f5f2;
  border-radius: 10px;
  overflow: hidden;
  margin: 24px 0 32px;
}
.collection-intro div {
  padding: clamp(22px, 4vw, 64px);
}
.collection-intro small {
  letter-spacing: 0.14em;
  font-weight: 700;
}
.collection-intro h1 {
  margin: 12px 0 16px;
  font-size: clamp(30px, 3.2vw, 56px);
}
.collection-intro p {
  max-width: 42ch;
  line-height: 1.5;
}
.collection-intro img {
  height: clamp(260px, 25vw, 410px);
  object-fit: cover;
}
.collection-related {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
}
@media (max-width: 700px) {
  .collection-intro {
    grid-template-columns: 1fr;
  }
  .collection-intro img {
    grid-row: 1;
    height: 240px;
  }
}
</style>
