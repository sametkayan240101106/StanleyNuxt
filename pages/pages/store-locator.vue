<script setup lang="ts">
import { departments, locate } from "~/lib/locator";
useMeta(() => "Store Locator");
const query = ref(""),
  category = ref(""),
  selected = ref(""),
  message = ref(""),
  pending = ref(false);
const position = ref<{ lat: number; lon: number }>();
const results = computed(() =>
  locate(query.value, category.value, position.value),
);
const focus = computed(
  () => results.value.find((s) => s.zip === selected.value) ?? results.value[0],
);
const list = ref<HTMLDivElement>();
let request = 0;
function clear() {
  request++;
  pending.value = false;
  query.value = "";
  category.value = "";
  selected.value = "";
  position.value = undefined;
  message.value = "";
}
function choose(zip: string) {
  selected.value = zip;
  const row = document.getElementById("store-" + zip);
  if (row && list.value) list.value.scrollTop = row.offsetTop;
}
watch(results, () => {
  selected.value = "";
  if (list.value) list.value.scrollTop = 0;
});
function nearby() {
  const id = ++request;
  function fail() {
    if (request === id) {
      pending.value = false;
      message.value =
        "Location unavailable. Search by city or ZIP code instead.";
    }
  }
  if (!navigator.geolocation) return fail();
  pending.value = true;
  message.value = "";
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      if (id !== request) return;
      position.value = { lat: coords.latitude, lon: coords.longitude };
      query.value = "";
      pending.value = false;
    },
    fail,
    { timeout: 8000 },
  );
}
</script>
<template>
  <article class="locator">
    <nav><NuxtLink to="/">Stanley 1913</NuxtLink> / Store Locator</nav>
    <h1>Store Locator</h1>
    <p class="notice">
      Demo locations · Fictional retailers and sample product ranges. Please
      don’t use these for travel.
    </p>
    <div class="finder-layout">
      <div class="results">
        <form @submit.prevent="focus && choose(focus.zip)">
          <label for="store-place">Find a retail store</label>
          <div class="place">
            <input
              id="store-place"
              v-model="query"
              type="search"
              placeholder="City, state or ZIP code"
            /><button aria-label="Search stores">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 7 7" />
              </svg>
            </button>
          </div>
          <div class="filters-row">
            <select v-model="category" aria-label="Product category">
              <option value="">All products</option>
              <option v-for="d in departments" :key="d">{{ d }}</option>
            </select>
            <button type="button" @click="nearby" :disabled="pending">
              {{ pending ? "Locating…" : "Use my location" }}
            </button>
          </div>
          <small v-if="message" role="alert">{{ message }}</small>
          <div class="filters-row">
            <span role="status"
              >{{ results.length }}
              {{ results.length === 1 ? "store" : "stores" }}
              {{ position ? "· nearest first" : "" }}</span
            ><button type="button" @click="clear">Clear all</button>
          </div>
        </form>
        <div class="places" ref="list">
          <button
            v-for="s in results"
            :key="s.zip"
            :id="'store-' + s.zip"
            @click="selected = s.zip"
            :aria-pressed="focus?.zip === s.zip"
          >
            <strong>{{ s.city }} · {{ s.area }}</strong>
            <span
              >{{ s.state }} {{ s.zip }}
              {{ s.miles !== null ? "· " + s.miles + " mi" : "" }}</span
            >
            <small>{{ s.products.join(" · ") }}</small>
          </button>
          <p v-if="!results.length">
            No stores found. Try another city or remove the product filter.
          </p>
        </div>
      </div>
      <div class="map">
        <div class="map-title">
          UNITED STATES <small>Illustrative map</small>
        </div>
        <div class="country">
          <svg viewBox="0 0 600 360" aria-hidden="true">
            <path
              fill="#fffef9"
              stroke="#c4cfc8"
              stroke-width="2"
              d="M6 13L19 22 24 12 300 12 343 26 370 23 342 43 361 55 382 43 407 58 425 91 467 82 483 66 521 57 536 38 549 30 559 12 576 9 587 42 562 57 547 85 521 91 509 103 498 128 486 142 493 167 456 208 440 232 459 284 454 314 444 316 416 264 405 245 380 246 359 252 342 245 348 260 322 253 294 260 279 278 271 321 255 310 237 271 213 260 205 275 182 251 165 236 149 236 147 246 111 244 76 220 45 219 38 199 23 183 11 139 4 103 11 78 8 60 16 32Z"
            />
            <path
              fill="#e5eeeb"
              d="M356 45Q348 96 369 110L374 63 393 85 406 70 392 54Z"
            />
          </svg>
          <button
            v-for="s in results"
            :key="s.zip"
            :class="{ chosen: focus?.zip === s.zip }"
            :title="s.city"
            :aria-label="'Show ' + s.city"
            :style="{
              left: ((s.lon + 125) / 60) * 100 + '%',
              top: ((50 - s.lat) / 27) * 100 + '%',
            }"
            @click="choose(s.zip)"
          >
            <span></span>
          </button>
        </div>
        <div class="map-card" v-if="focus">
          <strong>{{ focus.city }}, {{ focus.code }} · {{ focus.area }}</strong>
          <p>{{ focus.products.join(" · ") }}</p>
          <NuxtLink to="/collections/all">Shop online →</NuxtLink>
        </div>
      </div>
    </div>
  </article>
</template>
<style scoped>
.locator {
  max-width: 1440px;
  margin: auto;
  padding: 24px 5% 70px;
}
nav,
.notice,
.filters-row {
  font-size: 14px;
}
nav a,
.filters-row button,
.map-card a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.notice {
  color: #535353;
  margin: -8px 0 24px;
}
.finder-layout {
  border: 1px solid #ddd;
  display: grid;
  grid-template-columns: minmax(320px, 34%) 1fr;
  border-radius: 14px;
  overflow: hidden;
}
form,
.places > button,
.places p {
  padding: 18px 22px;
}
form label {
  font-size: 22px;
  font-weight: bold;
}
.place,
.filters-row,
.map-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
}
.place {
  border: 1px solid;
  border-radius: 5px;
  overflow: hidden;
}
.place input {
  min-width: 0;
  flex: 1;
  border: none;
  padding: 12px;
}
.place button {
  background: #111;
  color: white;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
}
select {
  border: 1px solid #bbb;
  background: white;
  padding: 10px;
  border-radius: 5px;
}
.places {
  height: 400px;
  overflow: auto;
  position: relative;
}
.places button {
  display: grid;
  gap: 5px;
  text-align: left;
  width: 100%;
  border-top: 1px solid #ddd;
}
.places button[aria-pressed="true"] {
  background: #edf1ec;
  box-shadow: inset 4px 0 #374e3b;
}
.places button:hover {
  background: #f6f6f5;
}
.places small,
.map-card p {
  color: #555;
}
.map {
  display: grid;
  align-content: space-between;
  gap: 15px;
  background: #e5eeeb;
  padding: 24px;
}
.map-title {
  margin: 0;
  color: #455b52;
  font-weight: 700;
  letter-spacing: 0.12em;
  font-size: 12px;
}
.country {
  position: relative;
  width: 100%;
  max-width: 750px;
  margin: auto;
  aspect-ratio: 5/3;
}
.country svg {
  width: 100%;
  display: block;
}
.country button {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
}
.country span {
  border: 2px solid white;
  background: black;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  box-shadow: 0 2px 4px #0003;
}
.country .chosen {
  z-index: 1;
}
.country .chosen span,
.country button:hover span {
  background: #a40624;
  transform: scale(1.45);
}
.map-card {
  padding: 16px 20px;
  border-radius: 10px;
  background: white;
  box-shadow: 0 3px 18px #0001;
}
.map-card p {
  margin: 5px 0;
  font-size: 14px;
}
@media (max-width: 800px) {
  .finder-layout {
    display: flex;
    flex-direction: column;
  }
  .results {
    display: contents;
  }
  .places {
    order: 3;
    height: 320px;
  }
  .map {
    padding: 16px;
  }
  .map-card {
    font-size: 14px;
  }
  .country span {
    width: 12px;
    height: 12px;
  }
  .country button {
    width: 24px;
    height: 24px;
  }
  form {
    padding: 16px;
  }
}
</style>
