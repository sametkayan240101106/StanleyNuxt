<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ items: Product[]; rail?: boolean; title?: string }>();
const fav = useFavorites(),
  { peek } = useBuy();
const hydrated = useState("mounted", () => false);
</script>
<template>
  <StoreCarousel v-if="rail" :title="title || 'Explore products'">
    <ProductTile
      v-for="p in items"
      :key="p.id"
      :item="p"
      :liked="hydrated && fav.items.some((v) => v.id === p.id)"
      @like="fav.toggle(p)"
      @peek="peek(p)"
    />
  </StoreCarousel>
  <section v-else class="grid">
    <ProductTile
      v-for="p in items"
      :key="p.id"
      :item="p"
      :liked="hydrated && fav.items.some((v) => v.id === p.id)"
      @like="fav.toggle(p)"
      @peek="peek(p)"
    />
  </section>
</template>
