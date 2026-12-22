<script setup lang="ts">
const props = defineProps<{
  title: string;
  mode: "teaser" | "products";
  shopAll?: string;
  count: number;
}>();
const track = ref<HTMLElement>();
const active = ref(0);
const last = ref(0);
let resize: ResizeObserver | undefined;
function positions() {
  const element = track.value;
  if (!element) return [];
  const max = element.scrollWidth - element.clientWidth;
  const first = element.firstElementChild;
  if (!first) return [];
  const origin = (first as HTMLElement).offsetLeft;
  const all = [
    ...new Set(
      Array.from(element.children).map((child) =>
        Math.round(
          Math.max(
            0,
            Math.min(max, (child as HTMLElement).offsetLeft - origin),
          ),
        ),
      ),
    ),
  ];
  const group =
    props.mode === "products"
      ? matchMedia("(min-width:1200px)").matches
        ? 2
        : matchMedia("(min-width:990px)").matches
          ? 3
          : 1
      : 1;
  return [
    ...new Set([
      ...all.filter((_, index) => index % group === 0),
      all[all.length - 1],
    ]),
  ];
}
function update() {
  const element = track.value;
  if (!element) return;
  const stops = positions();
  last.value = Math.max(0, stops.length - 1);
  active.value = stops.reduce(
    (closest, position, index) =>
      Math.abs(position - element.scrollLeft) <
      Math.abs(stops[closest] - element.scrollLeft)
        ? index
        : closest,
    0,
  );
}
function go(index: number) {
  const element = track.value,
    stops = positions();
  if (!element || !stops.length) return;
  const target = Math.min(stops.length - 1, Math.max(0, index));
  active.value = target;
  element.scrollTo({
    left: stops[target],
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function step(direction: number) {
  const element = track.value,
    stops = positions();
  if (!element || !stops.length) return;
  const nearest = stops.reduce(
    (closest, p, i) =>
      Math.abs(p - element.scrollLeft) <
      Math.abs(stops[closest] - element.scrollLeft)
        ? i
        : closest,
    0,
  );
  go(nearest + direction);
}
onMounted(() => {
  update();
  resize = new ResizeObserver(update);
  if (track.value) resize.observe(track.value);
});
onBeforeUnmount(() => resize?.disconnect());
</script>
<template>
  <section
    :class="['home-carousel', 'home-carousel--' + mode]"
    :aria-label="title"
  >
    <div class="hc-heading">
      <h2>{{ title }}</h2>
      <NuxtLink v-if="shopAll" class="hc-shop" :to="shopAll">Shop All</NuxtLink>
      <div
        v-if="mode === 'teaser' && last > 0"
        class="hc-controls hc-controls--teaser"
      >
        <button
          type="button"
          aria-label="Previous Slide"
          :disabled="active === 0"
          @click="step(-1)"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next Slide"
          :disabled="active === last"
          @click="step(1)"
        >
          →
        </button>
      </div>
    </div>
    <div class="hc-inner">
      <div
        ref="track"
        class="hc-track"
        tabindex="0"
        @scroll.passive="update"
        @keydown.left.self.prevent="step(-1)"
        @keydown.right.self.prevent="step(1)"
      >
        <slot />
      </div>
      <div
        v-if="mode === 'products' || last > 0"
        class="hc-bottom"
        :class="{ 'hc-bottom--teaser': mode === 'teaser' }"
      >
        <div
          v-if="mode === 'products'"
          class="hc-dots"
          aria-label="Carousel pages"
        >
          <button
            v-for="n in last + 1"
            :key="n"
            type="button"
            :class="{ active: active === n - 1 }"
            :aria-label="'Go to slide ' + n"
            :aria-current="active === n - 1 ? 'true' : undefined"
            @click="go(n - 1)"
          />
        </div>
        <div class="hc-controls">
          <button
            type="button"
            aria-label="Previous Slide"
            :disabled="active === 0"
            @click="step(-1)"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next Slide"
            :disabled="active === last"
            @click="step(1)"
          >
            →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
