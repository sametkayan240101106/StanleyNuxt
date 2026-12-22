<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ item: Product; mini?: boolean }>();
const { buy } = useBuy(),
  fav = useFavorites(),
  n = ref(1),
  color = ref(
    props.item.colors.includes(String(useRoute().query.color))
      ? String(useRoute().query.color)
      : props.item.colors[0],
  );
const emit = defineEmits<{ select: [index: number] }>();
function selectColor(value: string | undefined) {
  const image = props.item.variants?.find((v) => v.color === value)?.image;
  emit(
    "select",
    image
      ? Math.max(0, props.item.gallery.indexOf(image))
      : Math.max(0, props.item.colors.indexOf(value || "")) %
          props.item.gallery.length,
  );
}
const hydrated = useState("mounted", () => false);
</script>
<template>
  <div class="stack">
    <NuxtLink :to="'/brands/' + item.brand">{{ item.brand }}</NuxtLink>
    <h1>{{ item.title }}</h1>
    <MoneyText
      :amount="
        item.variants?.find((v) => v.color === color)?.price ?? item.price
      "
    /><ColorPicker
      v-model="color"
      :colors="item.colors"
      :variants="item.variants"
      @update:model-value="selectColor"
    /><QuantityPicker :n="n" :min="1" @change="n = $event" /><ActionButton
      @click="buy(item, color, n)"
      >Add to bag</ActionButton
    ><ActionButton light @click="fav.toggle(item)">{{
      hydrated && fav.items.some((p) => p.id === item.id)
        ? "♥ Saved"
        : "♡ Save to favorites"
    }}</ActionButton
    ><NuxtLink v-if="mini" class="link" :to="'/products/' + item.id"
      >Full details</NuxtLink
    ><template v-else
      ><details open>
        <summary>Details</summary>
        <p>
          Make room in your routine for the {{ item.title }}. Pick a finish for
          your next trip or pair it with other {{ item.brand }} gear.
        </p>
      </details>
      <details>
        <summary>Shipping & returns</summary>
        <NuxtLink to="/returns">See our practice returns policy</NuxtLink>
      </details></template
    >
  </div>
</template>
