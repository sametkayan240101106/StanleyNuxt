<script setup lang="ts">
const props = defineProps<{
  title: string;
  mode: "teaser" | "products";
  shopAll?: string;
  count: number;
}>();
const track = ref<HTMLElement>();
const active = ref(0),
  last = ref(0),
  pending = ref<number | null>(null);
const dragging = ref(false);
let resize: ResizeObserver | undefined;
let settleTimer: ReturnType<typeof setTimeout> | undefined;
let startX = 0,
  startScroll = 0,
  pointer: number | null = null,
  preventClick = false;
const dotIndices = computed(() => {
  const first = Math.max(0, Math.min(active.value - 2, last.value - 4));
  return Array.from(
    { length: Math.min(5, last.value + 1) },
    (_, i) => first + i,
  );
});
function positions() {
  const element = track.value;
  if (!element || !element.firstElementChild) return [];
  const max = Math.max(0, element.scrollWidth - element.clientWidth);
  const origin = (element.firstElementChild as HTMLElement).offsetLeft;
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
function nearest(stops: number[], scrollLeft: number) {
  return stops.reduce(
    (closest, position, index) =>
      Math.abs(position - scrollLeft) < Math.abs(stops[closest] - scrollLeft)
        ? index
        : closest,
    0,
  );
}
function update() {
  const el = track.value;
  if (!el) return;
  const stops = positions();
  last.value = Math.max(0, stops.length - 1);
  if (pending.value === null) active.value = nearest(stops, el.scrollLeft);
}
function settled() {
  pending.value = null;
  update();
}
function onScroll() {
  update();
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settled, 140);
}
function go(index: number) {
  const el = track.value,
    stops = positions();
  if (!el || !stops.length) return;
  const target = Math.min(stops.length - 1, Math.max(0, index));
  pending.value = target;
  active.value = target;
  el.scrollTo({
    left: stops[target],
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settled, 500);
}
function step(direction: number) {
  go((pending.value ?? active.value) + direction);
}
function startDrag(event: PointerEvent) {
  const el = track.value;
  if (!dragging.value) preventClick = false;
  if (
    !el ||
    event.pointerType !== "mouse" ||
    event.button !== 0 ||
    (event.target as HTMLElement).closest("button,.gift-color-track")
  )
    return;
  pointer = event.pointerId;
  startX = event.clientX;
  startScroll = el.scrollLeft;
}
function moveDrag(event: PointerEvent) {
  const el = track.value;
  if (pointer !== event.pointerId || !el) return;
  const delta = event.clientX - startX;
  if (!dragging.value && Math.abs(delta) < 7) return;
  if (!dragging.value) {
    dragging.value = true;
    pending.value = null;
    el.setPointerCapture(event.pointerId);
  }
  event.preventDefault();
  el.scrollLeft = startScroll - delta;
}
function stopDrag(event: PointerEvent) {
  if (pointer !== event.pointerId) return;
  pointer = null;
  if (!dragging.value) return;
  const el = track.value;
  dragging.value = false;
  preventClick = true;
  if (el?.hasPointerCapture(event.pointerId))
    el.releasePointerCapture(event.pointerId);
  if (el) go(nearest(positions(), el.scrollLeft));
}
function blockDraggedClick(event: MouseEvent) {
  if (!preventClick) return;
  preventClick = false;
  event.preventDefault();
  event.stopPropagation();
}
onMounted(() => {
  update();
  resize = new ResizeObserver(() => {
    pending.value = null;
    update();
  });
  if (track.value) resize.observe(track.value);
});
onBeforeUnmount(() => {
  resize?.disconnect();
  clearTimeout(settleTimer);
});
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
          <StoreIcon name="arrow-left" />
        </button>
        <button
          type="button"
          aria-label="Next Slide"
          :disabled="active === last"
          @click="step(1)"
        >
          <StoreIcon name="arrow-right" />
        </button>
      </div>
    </div>
    <div class="hc-inner">
      <div
        ref="track"
        class="hc-track"
        :class="{ dragging }"
        tabindex="0"
        @scroll.passive="onScroll"
        @scrollend="settled"
        @keydown.left.self.prevent="step(-1)"
        @keydown.right.self.prevent="step(1)"
        @pointerdown="startDrag"
        @pointermove="moveDrag"
        @pointerup="stopDrag"
        @pointercancel="stopDrag"
        @pointerleave="!dragging && (pointer = null)"
        @dragstart.prevent
        @click.capture="blockDraggedClick"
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
            v-for="n in dotIndices"
            :key="n"
            type="button"
            :class="{ active: active === n, near: Math.abs(active - n) === 1 }"
            :aria-label="'Go to slide ' + (n + 1)"
            :aria-current="active === n ? 'true' : undefined"
            @click="go(n)"
          />
        </div>
        <div class="hc-controls">
          <button
            type="button"
            aria-label="Previous Slide"
            :disabled="active === 0"
            @click="step(-1)"
          >
            <StoreIcon name="arrow-left" />
          </button>
          <button
            type="button"
            aria-label="Next Slide"
            :disabled="active === last"
            @click="step(1)"
          >
            <StoreIcon name="arrow-right" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
