<script setup lang="ts">
import type { Product, Result, Feature } from "~/types";
import hues from "~/assets/guide-hues.json";
useMeta(() => "Holiday Gift Guide");
const api = useMarket();
const tabs = [
  ["Gifts for Her", "gifts-for-her"],
  ["Gifts for Him", "gifts-for-him"],
  ["Holiday Collection", "holiday-collection"],
  ["Gifts for the Host", "gifts-for-entertainer-hostess"],
  ["Gifts for the Athlete", "gifts-for-the-athlete"],
  ["Gifts Under $50", "gifts-under-50"],
  ["Customize", "stanley-create-custom"],
] as const;
const tab = ref(0),
  hue = ref(0),
  choice = ref(0);
const quickShop = ref<HTMLDialogElement>();
const current = computed(() => hues[hue.value].items[choice.value]);
const category = computed(() => tabs[tab.value][1]);
const { data, status, error, refresh } = await useAsyncData(
  () => "guide-" + category.value,
  async () => {
    if (category.value === "gifts-for-her")
      return (
        await $fetch<Feature>(api + "/story", {
          query: { path: "/pages/holiday-gift-guide" },
        })
      ).picks;
    return (
      await $fetch<Result<Product>>(api + "/products", {
        query: { category: category.value, limit: 12 },
      })
    ).data;
  },
);
const quiz = ref<HTMLDialogElement>(),
  recipient = ref(0),
  budget = ref("");
const { buy } = useBuy(),
  ui = useUi(),
  adding = ref(false);
async function add() {
  const item = current.value;
  adding.value = true;
  try {
    const response = await $fetch<{ product: Product }>(
      api + "/products/" + item.id,
    );
    quickShop.value?.close();
    buy(response.product, item.color, 1);
  } catch {
    ui.notify("Could not add this item. Please try again.");
  } finally {
    adding.value = false;
  }
}
const services = [
  [
    "5cb1445cdd3ec8dff966",
    "Expedited Shipping",
    "Order with expedited shipping by 12/21 to get gifts in time.",
  ],
  [
    "47468711959f49bcbefd",
    "Easy Returns",
    "Hassle-free returns. We’ll provide the label.",
  ],
  [
    "d73817e27fc610a8c458",
    "Free Shipping",
    "Free standard shipping on all orders over $50.",
  ],
];
</script>
<template>
  <article class="guide">
    <section class="guide-cover">
      <img src="/media/90524a5f46eb04564e4f.jpg" alt="" fetchpriority="high" />
      <div>
        <h1>2026 Gift Guide</h1>
        <p>Everyone on your list, sorted</p>
        <button class="guide-cta" @click="quiz?.showModal()">
          Take The Quiz
        </button>
      </div>
      <a href="#gift-list" class="explore">Scroll to explore <span>↓</span></a>
    </section>
    <dialog
      ref="quiz"
      class="centered guide-quiz"
      aria-label="Gift finder"
      @click.self="quiz?.close()"
    >
      <form
        @submit.prevent="
          quiz?.close();
          navigateTo({
            path: '/collections/' + tabs[recipient][1],
            query: { max: budget || undefined },
          });
        "
      >
        <button type="button" aria-label="Close quiz" @click="quiz?.close()">
          ×
        </button>
        <h2>Find a gift</h2>
        <label
          >Who are you shopping for?<select v-model="recipient">
            <option v-for="i in [0, 1, 3, 4]" :key="i" :value="i">
              {{ tabs[i][0] }}
            </option>
          </select></label
        >
        <label
          >What’s your budget?<select v-model="budget">
            <option value="">Any price</option>
            <option
              v-for="price in [25, 50, 75, 100]"
              :key="price"
              :value="String(price)"
            >
              Up to ${{ price }}
            </option>
          </select></label
        >
        <button class="guide-cta">Show gifts</button>
      </form>
    </dialog>
    <section id="gift-list">
      <h2>Gifts for all</h2>
      <p>
        From tumblers and mugs to bags and coolers, find gifts they’ll use every
        day.
      </p>
      <div class="guide-tabs">
        <button
          v-for="([name, id], i) in tabs"
          :key="id"
          :aria-pressed="tab === i"
          @click="tab = i"
        >
          {{ name }}
        </button>
      </div>
      <LoadState
        :pending="status === 'pending'"
        :failed="!!error"
        @retry="refresh()"
      >
        <ProductGrid
          v-if="data?.length"
          rail
          :key="category"
          :title="tabs[tab][0]"
          :items="data"
        />
      </LoadState>
      <NuxtLink class="guide-cta" :to="'/collections/' + category"
        >Shop All
        {{
          tabs[tab][0] === "Customize" ? "Customizable Gifts" : tabs[tab][0]
        }}</NuxtLink
      >
    </section>
    <section class="hue" id="choose-a-hue" aria-labelledby="hue-title">
      <h2 id="hue-title">Choose a hue</h2>
      <p>Some people are just a color.</p>
      <div class="palette" role="group" aria-label="Choose a color">
        <button
          v-for="(group, i) in hues"
          :key="group.name"
          :aria-pressed="i === hue"
          @click="
            hue = i;
            choice = 0;
          "
        >
          <i :style="{ background: group.hex }" />{{ group.name }}
        </button>
      </div>
      <div class="hue-items" :key="hue">
        <button
          v-for="(item, i) in hues[hue].items"
          :key="item.id + item.color"
          aria-haspopup="dialog"
          @click="
            choice = i;
            quickShop?.showModal();
          "
        >
          <img
            loading="lazy"
            :src="item.image"
            :alt="item.title + ' ' + item.color"
          />
        </button>
      </div>
      <dialog
        ref="quickShop"
        aria-label="Quick Shop"
        class="centered hue-dialog"
        @click.self="quickShop?.close()"
      >
        <div class="quick-head">
          Quick Shop<button
            aria-label="Close quick shop"
            @click="quickShop?.close()"
          >
            ×
          </button>
        </div>
        <div class="quick" :key="current.image">
          <NuxtLink
            :to="{
              path: '/products/' + current.id,
              query: { color: current.color },
            }"
            ><img
              loading="lazy"
              :src="current.image"
              :alt="current.color"
            /><strong>{{ current.title }}</strong></NuxtLink
          >
          <div>{{ current.color }} · <MoneyText :amount="current.price" /></div>
          <button class="guide-cta" :disabled="adding" @click="add">
            Add to Cart
          </button>
          <NuxtLink
            class="see"
            :to="{
              path: '/products/' + current.id,
              query: { color: current.color },
            }"
            >See Details</NuxtLink
          >
        </div>
      </dialog>
    </section>
    <section class="gift-pair">
      <NuxtLink
        v-for="(pic, i) in ['6477a47f7df7502b8d33', '9defd6598a46d335b071']"
        :key="pic"
        :to="'/collections/' + tabs[i][1]"
        ><img :src="'/media/' + pic + '.jpg'" alt="" loading="lazy" />
        <div>
          <h2>{{ i ? "Gifts for him" : "Gifts for her" }}</h2>
          <span class="guide-cta">Shop Now</span>
        </div></NuxtLink
      >
    </section>
    <section class="bows">
      <picture
        ><source
          media="(max-width:700px)"
          srcset="/media/69e0de4ffd7814b2870c.jpg" />
        <img
          loading="lazy"
          src="/media/a2e596e3a19dc0223461.jpg"
          alt="Holiday Collection"
      /></picture>
      <div>
        <h2>All of the bows.<br />None of the wrapping.</h2>
        <NuxtLink class="guide-cta" to="/collections/holiday-collection"
          >Shop the Holiday Collection</NuxtLink
        >
      </div>
    </section>
    <section class="services">
      <h2>Easy Gifting</h2>
      <div>
        <section v-for="[icon, title, copy] in services" :key="title">
          <img :src="'/media/' + icon + '.png'" alt="" loading="lazy" />
          <h3>{{ title }}</h3>
          {{ copy }}
        </section>
      </div>
    </section>
    <HomeTicker image="/media/d81defbe5b76a64f185f.png" />
  </article>
</template>
<style scoped>
.guide {
  overflow: clip;
  text-align: center;
}
.guide h1,
.guide h2 {
  margin: 0;
  font-size: clamp(32px, 3.6vw, 64px);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1.04;
}
.guide p {
  font-size: clamp(16px, 1.3vw, 22px);
  margin: 14px 0 26px;
}
.guide-cover,
.bows,
.gift-pair a {
  position: relative;
  display: flex;
  align-items: center;
  isolation: isolate;
  overflow: hidden;
  color: #fff;
  text-align: left;
}
.guide-cover {
  height: clamp(460px, 43vw, 790px);
  padding: 0 7%;
  background: #13474c;
}
.guide-cover h1 {
  font-size: clamp(43px, 5.7vw, 105px);
}
.guide-cover > img,
.gift-pair img,
.bows img {
  position: absolute;
  inset: 0;
  height: 100%;
  object-fit: cover;
  z-index: -2;
  transition: transform 0.7s;
}
.guide-cover > img {
  left: auto;
  width: 65%;
  object-position: 50% 66%;
  mask-image: linear-gradient(90deg, transparent, #000 32%);
}
.guide-cover:before,
.gift-pair a:before,
.bows:before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(90deg, #071f2680, transparent 74%);
}
.guide-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 10px 26px;
  border-radius: 4px;
  background: #111;
  color: white;
  font-weight: 700;
  transition:
    background 0.2s,
    color 0.2s;
}
.guide-cover .guide-cta,
.gift-pair .guide-cta,
.bows .guide-cta,
.guide-cta:hover {
  background: white;
  color: #111;
  box-shadow: 0 0 0 1px currentColor;
}
.guide-cover .guide-cta,
.gift-pair .guide-cta,
.bows .guide-cta {
  box-shadow: none;
}
.guide-cover .guide-cta:hover,
.gift-pair a:hover .guide-cta,
.bows .guide-cta:hover {
  background: #111;
  color: white;
}
.explore {
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 14px;
  font-weight: 700;
  text-shadow: 0 1px 5px #000;
}
.explore span {
  display: block;
  text-align: center;
  font-size: 24px;
}
#gift-list,
.services {
  padding: clamp(36px, 5vw, 90px) 6vw;
  scroll-margin-top: 105px;
}
.guide-tabs,
.palette {
  display: flex;
  justify-content: center;
  gap: 12px 24px;
  flex-wrap: wrap;
}
.guide-tabs button {
  padding: 6px 0;
  border-bottom: 2px solid transparent;
}
.guide-tabs button[aria-pressed="true"],
.guide-tabs button:hover {
  border-color: #111;
}
#gift-list :deep(.product-carousel) {
  text-align: left;
  min-width: 0;
  margin: 20px 0;
}
#gift-list :deep(.carousel-heading h2) {
  font-size: 24px;
}
.hue {
  width: min(1440px, 83.333%);
  margin: 0 auto;
  padding: 24px 0 72px;
  background: #fff;
  color: #000;
  scroll-margin-top: 110px;
}
.guide .hue h2 {
  font-size: clamp(54px, 6.25vw, 108px);
  line-height: 1.03;
  letter-spacing: -0.045em;
}
.guide .hue p {
  font-size: 19px;
  margin: 12px 0 48px;
}
.palette {
  gap: 10px;
}
.palette button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 47px;
  border: 2px solid #b2b2b2;
  border-radius: 10px;
  padding: 6px 10px;
  font-size: 17px;
  transition: border-color 0.18s;
}
.palette i {
  height: 29px;
  width: 29px;
  border-radius: 5px;
  border: 1px solid #111;
}
.palette [aria-pressed="true"],
.palette button:hover {
  border-color: #111;
}
.hue-items {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: min(1.667vw, 29px);
  margin-top: 62px;
}
.hue-items button {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f3f3f3;
  border-radius: clamp(10px, 1.1vw, 20px);
}
.hue-items img {
  width: 67%;
  aspect-ratio: 1;
  object-fit: contain;
  mix-blend-mode: multiply;
  transition: transform 0.28s ease;
}
.hue-items button:hover img,
.hue-items button:focus-visible img {
  transform: scale(1.06);
}
.hue-dialog {
  width: min(420px, 94vw);
  border-radius: 14px;
  text-align: center;
}
.quick-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 18px;
  background: #111;
  color: white;
  font-weight: bold;
}
.quick-head button {
  font-size: 28px;
}
.quick {
  padding: 20px;
}
.quick img {
  max-height: 42dvh;
  object-fit: contain;
  margin: 0 auto 16px;
}
@media (max-width: 1100px) {
  .hue {
    width: 92%;
  }
  .palette button {
    min-height: 40px;
    font-size: 14px;
    gap: 6px;
    padding: 5px 8px;
  }
  .palette i {
    width: 23px;
    height: 23px;
  }
  .palette {
    gap: 6px;
  }
}
.quick strong {
  font-size: 20px;
  display: block;
  margin-bottom: 6px;
}
.quick .guide-cta,
.bows .guide-cta,
.gift-pair .guide-cta {
  margin-top: 20px;
}
.see {
  margin-left: 22px;
  text-decoration: underline;
}
.gift-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.gift-pair a {
  aspect-ratio: 1;
  align-items: flex-end;
  padding: 7%;
}
.gift-pair a:before {
  background: linear-gradient(transparent 40%, #0008);
}
.gift-pair a:hover img {
  transform: scale(1.04);
}
.bows {
  aspect-ratio: 2.4;
  padding: 6vw;
}
.services > div {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin: 40px auto 0;
  max-width: 1150px;
}
.services img {
  width: 38px;
  height: 38px;
  margin: auto;
  object-fit: contain;
}
.services h3 {
  margin: 14px 0 6px;
}
.guide-quiz {
  border-radius: 12px;
  text-align: left;
}
.guide-quiz form {
  padding: 32px;
  display: grid;
  gap: 20px;
}
.guide-quiz form > button:first-child {
  justify-self: end;
  font-size: 28px;
}
.guide-quiz select {
  display: block;
  width: 100%;
  padding: 12px;
  background: white;
  border-radius: 5px;
  margin-top: 8px;
}
@media (max-width: 740px) {
  .guide-cover {
    height: clamp(510px, 140vw, 740px);
    align-items: flex-start;
    padding-top: 13vw;
  }
  .guide-cover > img {
    width: 100%;
    mask-image: none;
    object-position: center 58%;
  }
  .gift-pair,
  .services > div {
    grid-template-columns: 1fr;
  }
  .bows {
    aspect-ratio: 0.8;
    align-items: flex-end;
    padding-bottom: 10%;
  }
  .guide-tabs {
    flex-wrap: nowrap;
    overflow: auto;
    justify-content: start;
    scrollbar-width: none;
    white-space: nowrap;
  }
  .hue-items {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 28px;
    gap: 10px;
  }
  .guide .hue h2 {
    font-size: clamp(38px, 9vw, 60px);
  }
  .guide .hue p {
    font-size: 16px;
    margin: 10px 0 24px;
  }
  .hue {
    padding-bottom: 36px;
  }
  .palette {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    max-width: 380px;
    margin: auto;
  }
  .palette button {
    justify-content: flex-start;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .quick,
  .hue-items,
  .guide-cover > div {
    animation: guide-in 0.45s ease-out;
  }
}
@keyframes guide-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
</style>
