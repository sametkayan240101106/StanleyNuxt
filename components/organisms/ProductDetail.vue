<script setup lang="ts">
import type { Detail } from "~/types";
const props = defineProps<Detail & { customColors: string[] }>();
const { product: p, info } = props;
const route = useRoute(),
  router = useRouter(),
  fav = useFavorites(),
  { buy } = useBuy();
const quantity = ref(1),
  offer = ref(true),
  action = ref<HTMLElement>(),
  sticky = ref(true);
const all = p.variants || [];
const choices = [
  ...info.options,
  ...all
    .filter((v) => !info.options.some((o) => v.color === o.color))
    .map((v) => ({
      color: v.color,
      group: "More Colors",
      variant: "",
      sku: "",
      custom: false,
      stock: true,
      photos: undefined,
    })),
].map((o) => ({
  ...o,
  image: all.find((v) => v.color === o.color)?.image || p.gallery[0],
}));
const groups = [...new Set(choices.map((o) => o.group))].map((title) => ({
  title,
  items: choices.filter((o) => o.group === title),
}));
const current = computed(
  () =>
    choices.find((o) => o.variant && o.variant === route.query.variant) ||
    choices.find((o) => o.color === route.query.color) ||
    choices.find((o) => o.stock) ||
    choices[0],
);
const color = computed(() => current.value?.color || p.colors[0]);
const variant = computed(() => all.find((v) => v.color === color.value));
const price = computed(() => variant.value?.price ?? p.price);
const size =
  info.sizes.find((s) => s.id === p.id)?.title ||
  p.title.split(" | ").slice(1).join(" | ");
const caption = computed(() =>
  [size, color.value === "Default" ? "" : color.value]
    .filter(Boolean)
    .join(" | "),
);
const gallery = computed(() => {
  const selected = current.value;
  if (selected?.photos?.length) return selected.photos;
  const first = selected?.image || p.gallery[0];
  const gallery = info.gallery.length ? info.gallery : p.gallery;
  return [...new Set([first, ...gallery.slice(1)])].slice(0, 5);
});
function choose(option: (typeof choices)[number]) {
  router.replace({
    query: {
      ...route.query,
      color: option.variant ? undefined : option.color,
      variant: option.variant || undefined,
    },
  });
}
function add() {
  if (current.value?.stock !== false) buy(p, color.value, quantity.value);
}
let observer: IntersectionObserver | undefined;
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    sticky.value = !entry.isIntersecting;
  });
  if (action.value) observer.observe(action.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <div class="pd">
    <div class="pd-wrap">
      <nav class="pd-crumbs" aria-label="Breadcrumb">
        <NuxtLink to="/">Stanley 1913</NuxtLink>
        <template v-for="link in info.crumbs" :key="link.id">
          /
          <NuxtLink :to="'/collections/' + link.id">{{
            link.title
          }}</NuxtLink></template
        >
        / <NuxtLink :to="route.fullPath">{{ p.title }}</NuxtLink>
      </nav>
      <div class="pd-main">
        <ProductGallery
          :images="gallery"
          :title="p.title + ' ' + color"
          :custom="!!current?.custom"
        />
        <section class="pd-options">
          <h1>{{ p.title }}</h1>
          <a class="pd-score" href="#reviews"
            ><ProductStars :score="p.rating || 0" />
            {{ p.reviewCount || 0 }} Reviews</a
          >
          <div class="pd-price" :class="{ 'pd-sale': variant?.compareAt }">
            <MoneyText :amount="price" />
            <del v-if="variant?.compareAt"
              ><MoneyText :amount="variant.compareAt"
            /></del>
          </div>
          <template v-if="size || info.sizes.length">
            <p>Size: {{ size }}</p>
            <div class="pd-sizes">
              <NuxtLink
                v-for="s in info.sizes"
                :key="s.id"
                :aria-current="s.id === p.id ? 'page' : undefined"
                :to="{ path: '/products/' + s.id, query: { color } }"
                >{{ s.title }}</NuxtLink
              >
              <span v-if="!info.sizes.some((s) => s.id === p.id) && size">{{
                size
              }}</span>
            </div></template
          >
          <p v-if="color && color !== 'Default'" aria-live="polite">
            Color: {{ color }}
          </p>
          <div v-for="group in groups" :key="group.title" class="pd-group">
            <h3 :class="{ 'pd-sale': group.title === 'Sale' }">
              {{ group.title === "Sale" ? "◆ " : "" }}{{ group.title }}
            </h3>
            <div class="pd-options-grid">
              <button
                v-for="opt in group.items"
                :key="opt.color"
                :aria-pressed="current?.color === opt.color"
                :aria-label="opt.color"
                :title="opt.color"
                :class="{ 'pd-unavailable': !opt.stock }"
                @click="choose(opt)"
              >
                <img :src="opt.image" loading="lazy" alt="" /><small
                  v-if="opt.custom && opt.color !== color"
                  >⚝</small
                >
              </button>
            </div>
          </div>
          <p v-if="current?.sku" class="pd-sku">SKU: {{ current.sku }}</p>
          <NuxtLink
            v-if="customColors.length"
            class="pd-custom"
            :to="{
              path: '/customize/' + p.id,
              query: {
                color: customColors.includes(color) ? color : customColors[0],
              },
            }"
          >
            ✧
            {{
              customColors.includes(color)
                ? "Customize"
                : "Customize another color"
            }}
          </NuxtLink>
          <div class="pd-actions" ref="action">
            <QuantityPicker
              :n="quantity"
              :min="1"
              @change="quantity = $event"
            />
            <button
              class="pd-buy"
              :disabled="current?.stock === false"
              @click="add"
            >
              {{ current?.stock === false ? "Sold Out" : "Add to Cart" }}
            </button>
          </div>
          <div class="pd-links">
            <details>
              <summary>View Expedited Shipping Options</summary>
              <p>Choose Express at checkout for expedited shipping.</p>
            </details>
            <button @click="fav.toggle(p)">
              {{
                fav.items.some((item) => item.id === p.id)
                  ? "♥ Saved"
                  : "♡ Save to favorites"
              }}
            </button>
          </div>
          <h3>Goes Great With</h3>
          <ProductPair
            v-for="item in related.slice(0, 2)"
            :key="item.id"
            :item="item"
          />
        </section>
      </div>
    </div>
    <details class="pd-band" open>
      <summary class="pd-wide">Details &amp; Specifications</summary>
      <div class="pd-wide pd-description">
        <div>
          <p v-for="text in info.copy" :key="text">{{ text }}</p>
          <ul v-if="info.features.length">
            <li v-for="feature in info.features" :key="feature">
              {{ feature }}
            </li>
          </ul>
          <div class="pd-specs">
            <div v-for="s in info.specs" :key="s.title">
              <strong>{{ s.title }}</strong><br />{{ s.value }}
            </div>
          </div>
        </div>
        <img :src="gallery[0]" :alt="p.title" loading="lazy" />
      </div>
    </details>
    <div class="pd-wrap pd-related">
      <ProductGrid rail title="You May Also Like" :items="related" />
    </div>
    <section id="reviews" class="pd-band">
      <div class="pd-wide"><ProductReviews :item="p" /></div>
    </section>
    <div class="pd-wide pd-stars-row">
      <div class="spread">
        <h2>Meet the All-Stars</h2>
        <NuxtLink to="/collections/all">SHOP ALL</NuxtLink>
      </div>
      <ProductGrid :items="stars" />
    </div>
    <Transition name="fade"
      ><div v-if="sticky" class="pd-sticky" :class="{ 'with-offer': offer }">
        <img :src="gallery[0]" alt="" />
        <div>
          <strong>{{ p.title.split(" | ")[0] }}</strong><small>{{
            caption
          }}</small>
        </div>
        <MoneyText :amount="price" /><button
          class="pd-buy"
          :disabled="current?.stock === false"
          @click="add"
        >
          {{ current?.stock === false ? "Sold Out" : "Add to Cart" }}
        </button>
      </div></Transition
    >
    <div v-if="offer" class="pd-offer">
      <a href="#newsletter">Get 20% Off</a
      ><button aria-label="Dismiss offer" @click="offer = false">×</button>
    </div>
  </div>
</template>
