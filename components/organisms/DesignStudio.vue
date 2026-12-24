<script setup lang="ts">
import type { Product, HomeColor, Personalization } from "~/types";
import { fonts, inks } from "~/lib/personalization";
const props = defineProps<{ product: Product; options: HomeColor[] }>();
const route = useRoute(),
  cart = useCart(),
  ui = useUi();
const color = ref(
  props.options.findIndex((v) => v.color === route.query.color),
);
const selected = computed(() => props.options[color.value] || props.options[0]);
const startX = /quencher|protour|camp mug|stein/i.test(props.product.title)
  ? 44
  : 50;
const defaults: Personalization = {
  text: "",
  font: "Classic",
  ink: "Graphite",
  vertical: false,
  x: startX,
  y: 61,
};
const draft = reactive({ ...defaults });
const amount = ref(1),
  message = ref(""),
  input = ref<HTMLInputElement>();
const preview = computed(() => ({
  ...draft,
  text: draft.text.trim() || "Your name",
}));
const price = computed(() => selected.value.price ?? props.product.price);
function reset() {
  Object.assign(draft, defaults);
  message.value = "";
  amount.value = 1;
}
function save() {
  if (!draft.text.trim()) {
    message.value = "Enter a name or message before adding to cart.";
    input.value?.focus();
    return;
  }
  cart.add(props.product, selected.value.color, amount.value, preview.value);
  ui.panel = "cart";
}
</script>
<template>
  <div class="studio">
    <nav>
      <NuxtLink to="/">Stanley 1913</NuxtLink> /
      <NuxtLink to="/collections/stanley-create-custom">Customize</NuxtLink> /
      {{ product.title }}
    </nav>
    <div class="studio-layout">
      <section class="canvas" aria-label="Live preview">
        <span>Live preview</span>
        <DesignPreview
          :src="selected.image"
          :title="product.title + ' ' + selected.color"
          :design="preview"
        />
        <small>Placement and colors are approximate.</small>
      </section>
      <form @submit.prevent="save">
        <div class="tools">
          <span>STANLEY CREATE</span
          ><NuxtLink to="/collections/stanley-create-custom"
            >Change product</NuxtLink
          >
        </div>
        <h1>{{ product.title }}</h1>
        <MoneyText :amount="price" />
        <fieldset>
          <legend>
            Color <span>{{ selected.color }}</span>
          </legend>
          <div class="variants">
            <button
              type="button"
              v-for="(opt, i) in options"
              :key="opt.color"
              :title="opt.color"
              :aria-pressed="selected.color === opt.color"
              @click="color = i"
            >
              <img :src="opt.image" :alt="opt.color" loading="lazy" />
            </button>
          </div>
        </fieldset>
        <fieldset>
          <legend>Personalize it</legend>
          <div class="text-entry">
            <input
              ref="input"
              v-model="draft.text"
              maxlength="16"
              aria-label="Name or message"
              placeholder="Enter a name or message"
              @input="message = ''"
            /><small>{{ draft.text.length }}/16</small>
          </div>
          <p v-if="message" role="alert">{{ message }}</p>
        </fieldset>
        <fieldset>
          <legend>Font</legend>
          <div class="buttons">
            <button
              v-for="(family, name) in fonts"
              :key="name"
              type="button"
              :style="{
                fontFamily: family,
                fontWeight: name === 'Bold' ? 900 : 400,
                fontStyle: name === 'Script' ? 'italic' : 'normal',
              }"
              :aria-pressed="draft.font === name"
              @click="draft.font = name"
            >
              {{ name }}
            </button>
          </div>
        </fieldset>
        <fieldset>
          <legend>
            Text color <span>{{ draft.ink }}</span>
          </legend>
          <div class="inks">
            <button
              v-for="(paint, name) in inks"
              :key="name"
              type="button"
              :aria-label="name"
              :title="name"
              :style="{ background: paint }"
              :aria-pressed="draft.ink === name"
              @click="draft.ink = name"
            />
          </div>
        </fieldset>
        <fieldset>
          <legend>Direction</legend>
          <div class="buttons">
            <button
              type="button"
              :aria-pressed="!draft.vertical"
              @click="draft.vertical = false"
            >
              Horizontal
            </button>
            <button
              type="button"
              :aria-pressed="draft.vertical"
              @click="draft.vertical = true"
            >
              Vertical
            </button>
          </div>
        </fieldset>
        <details>
          <summary>Adjust placement</summary>
          <label
            >Left / right<input
              type="range"
              min="35"
              max="60"
              v-model.number="draft.x"
          /></label>
          <label
            >Up / down<input
              type="range"
              min="32"
              max="75"
              v-model.number="draft.y"
          /></label>
        </details>
        <div class="tools">
          <button type="button" @click="reset">Reset design</button
          ><NuxtLink
            :to="{
              path: '/products/' + product.id,
              query: { color: selected.color },
            }"
            >See product details</NuxtLink
          >
        </div>
        <div class="order">
          <QuantityPicker
            :n="amount"
            :min="1"
            @change="amount = $event"
          /><button class="add" type="submit">
            Add to Cart · <MoneyText :amount="price * amount" />
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
<style scoped>
.studio nav {
  font-size: 14px;
  margin-bottom: 24px;
}
.studio a,
.tools button {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.studio-layout {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 5%;
  align-items: start;
}
.canvas {
  background: #f7f6f5;
  position: sticky;
  top: 106px;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}
.canvas > span:first-child {
  display: block;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
}
.canvas .design-preview {
  max-width: min(100%, calc(100dvh - 245px));
  margin: auto;
}
.canvas small {
  color: #565656;
}
.tools,
.text-entry,
.order,
.buttons,
.inks,
details label {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: space-between;
}
.tools {
  font-size: 14px;
}
.tools span {
  font-weight: 700;
  letter-spacing: 0.1em;
}
.studio h1 {
  font-size: clamp(26px, 2.5vw, 40px);
  margin: 18px 0;
}
form {
  min-width: 0;
  font-size: 21px;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 22px 0;
  min-width: 0;
}
legend,
summary {
  font-size: 16px;
  font-weight: 600;
  padding: 0;
  margin-bottom: 10px;
}
legend span {
  font-weight: 400;
  margin-left: 8px;
}
.variants {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(52px, 1fr));
  gap: 5px;
  max-height: 185px;
  overflow: auto;
  padding: 2px;
}
.variants button {
  aspect-ratio: 1;
  background: #f8f7f6;
  border: 1px solid transparent;
  border-radius: 5px;
}
.variants img {
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.buttons button,
.text-entry,
.order .row {
  font-size: 16px;
  border: 1px solid #aaa;
  border-radius: 5px;
  min-height: 46px;
}
.buttons button {
  flex: 1;
  transition: background 0.18s;
}
.buttons button[aria-pressed="true"],
.add {
  background: #111;
  color: white;
  border-color: #111;
}
.variants button[aria-pressed="true"],
fieldset button:hover {
  border-color: #111;
}
.text-entry {
  padding: 0 12px;
}
.text-entry input {
  width: 100%;
  min-width: 0;
  outline: none;
  border: 0;
}
.text-entry:focus-within {
  outline: 2px solid;
}
.inks {
  justify-content: start;
  padding: 3px;
  gap: 16px;
}
.inks button {
  width: 32px;
  height: 32px;
  border: 1px solid #999;
  border-radius: 50%;
}
.inks button[aria-pressed="true"] {
  outline: 1px solid;
  outline-offset: 3px;
}
details {
  margin-bottom: 18px;
  font-size: 14px;
  border-bottom: 1px solid #ccc;
}
summary {
  margin: 0;
}
details label {
  margin-top: 12px;
}
details input {
  accent-color: #111;
  width: 58%;
}
.order {
  margin-top: 18px;
  font-size: 16px;
}
.order .row {
  min-height: 54px;
  gap: 8px;
}
.add {
  flex: 1;
  min-height: 54px;
  border-radius: 4px;
  font-weight: bold;
}
.add:hover {
  background: #333;
}
[role="alert"] {
  font-size: 14px;
  color: #a50014;
  margin-top: 8px;
}
@media (max-width: 800px) {
  .studio-layout {
    display: block;
  }
  .canvas {
    top: 0;
    z-index: 2;
    margin-bottom: 20px;
    padding: 8px;
  }
  .canvas .design-preview {
    width: min(32vh, 100%);
  }
  .canvas > span:first-child,
  .canvas small {
    position: absolute;
    font-size: 11px;
    left: 10px;
  }
  .canvas small {
    bottom: 6px;
  }
  .buttons {
    gap: 5px;
  }
  .buttons button {
    font-size: 14px;
  }
}
@media (max-height: 560px) and (max-width: 800px) {
  .canvas {position:relative;}
}
</style>
