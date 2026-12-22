<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ items: Product[]; rail?: boolean }>();
const fav = useFavorites(),
  { peek } = useBuy(),
  track = ref<HTMLElement>();
function slide(n: number) {
  track.value?.scrollBy({
    left: n * track.value.clientWidth * 0.78,
    behavior: "smooth",
  });
}
const hydrated = useState("mounted", () => false);
</script>
<template>
  <section>
    <div class="spread" v-if="rail">
      <SectionTitle><slot /></SectionTitle>
      <div class="row">
        <RoundButton aria-label="Previous products" @click="slide(-1)"
          >←</RoundButton
        ><RoundButton aria-label="More products" @click="slide(1)"
          >→</RoundButton
        >
      </div>
    </div>
    <div ref="track" :class="rail ? 'rail' : 'grid'">
      <ProductTile
        v-for="p in items"
        :key="p.id"
        :item="p"
        :liked="hydrated && fav.items.some((v) => v.id === p.id)"
        @like="fav.toggle(p)"
        @peek="peek(p)"
      />
    </div>
  </section>
</template>
