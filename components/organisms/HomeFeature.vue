<script setup lang="ts">
import type { HomeFeature } from "~/types";
const props = defineProps<{ feature: HomeFeature }>();
const index = ref(0);
const current = computed(() => props.feature.items[index.value]);
const hover = ref(false);
const paused = ref(false);
let start = 0;
let timer: ReturnType<typeof setInterval>;
function move(step: number) {
  const count = props.feature.items.length;
  index.value = (index.value + step + count) % count;
}
function swipe(event: TouchEvent) {
  const delta = start - event.changedTouches[0].clientX;
  if (Math.abs(delta) > 45) {
    paused.value = true;
    move(Math.sign(delta));
  }
}
onMounted(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  paused.value = reduced.matches;
  timer = setInterval(() => {
    if (!paused.value && !hover.value && !document.hidden) move(1);
  }, 5500);
});
onUnmounted(() => clearInterval(timer));
</script>
<template>
  <section class="essentials" :aria-label="feature.title">
    <picture>
      <source media="(min-width: 990px)" :srcset="feature.wide" />
      <img :src="feature.small" alt="" loading="lazy" />
    </picture>
    <div
      class="showcase"
      @mouseenter="hover = true"
      @mouseleave="hover = false"
      @touchstart="start = $event.touches[0].clientX"
      @touchend="swipe"
      @keydown.left.prevent="move(-1)"
      @keydown.right.prevent="move(1)"
    >
      <div>
        {{ feature.eyebrow }}
        <h2>{{ feature.title }}</h2>
      </div>
      <div class="stage" @focusin="paused = true">
        <button aria-label="Previous product" @click="move(-1)"></button>
        <NuxtLink :to="current.to">
          <img
            v-for="(item, i) in feature.items"
            :key="item.image"
            :class="{ active: i === index }"
            :src="item.image"
            :alt="i === index ? item.title : ''"
            loading="lazy"
          />
        </NuxtLink>
        <button aria-label="Next product" @click="move(1)"></button>
      </div>
      <div :aria-live="paused ? 'polite' : 'off'">
        {{ current.title }}
        <NuxtLink :to="current.to" @focus="paused = true"
          >Shop Now <span aria-hidden="true">→</span></NuxtLink
        >
      </div>
      <button
        class="play"
        :aria-label="paused ? 'Play slideshow' : 'Pause slideshow'"
        @click="paused = !paused"
      >
        {{ paused ? "▶" : "Ⅱ" }}
      </button>
    </div>
  </section>
</template>
<style scoped>
.essentials {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding: 24px 48px;
}
@media (min-width: 990px) {
  picture {
    aspect-ratio: 8/9;
    min-width: 0;
  }
}
picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.showcase {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  text-align: center;
  background: #faf9f8;
  font-size: 18px;
  min-width: 0;
  padding: 20px 0;
  gap: 12px;
}
.showcase h2 {
  margin: 6px 0 0;
}
.stage {
  display: grid;
  width: 100%;
  grid-template-columns: 44px minmax(0, 51%) 44px;
  justify-content: space-evenly;
  align-items: center;
}
.stage a {
  position: relative;
  aspect-ratio: 1;
}
.stage img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  transform: translateX(6%);
  transition:
    opacity 0.4s,
    transform 0.4s;
}
.stage img.active {
  opacity: 1;
  transform: none;
}
button {
  width: 44px;
  height: 44px;
  color: #111;
  cursor: pointer;
  border: 0;
  background: transparent;
}
.stage button::before {
  content: "";
  display: inline-block;
  width: 13px;
  height: 13px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(135deg);
}
.stage button:last-child::before {
  transform: rotate(-45deg);
}
.play {
  position: absolute;
  right: 4px;
  bottom: 4px;
  font-size: 14px;
}
.showcase div:last-of-type a {
  display: block;
  margin-top: 20px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}
@media (max-width: 989px) {
  .essentials {
    grid-template-columns: 1fr;
    padding: 20px 24px;
    gap: 0;
  }
  .showcase {
    padding: 32px 0;
    font-size: 16px;
  }
  .stage {
    grid-template-columns: 44px min(60%, 330px) 44px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .stage img {
    transition: none;
  }
}
</style>
