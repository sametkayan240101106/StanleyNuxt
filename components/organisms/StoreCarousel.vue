<script setup lang="ts">
const props = defineProps<{ title: string; label?: string }>();
const track = ref<HTMLElement>();
const canBack = ref(false);
const canNext = ref(false);
let observer: ResizeObserver | undefined;
function update() {
  const element = track.value;
  if (!element) return;
  canBack.value = element.scrollLeft > 2;
  canNext.value =
    element.scrollLeft + element.clientWidth < element.scrollWidth - 2;
}
function move(direction: number) {
  const element = track.value;
  const first = element?.firstElementChild;
  if (!element || !first) return;
  const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
  const distance = first.getBoundingClientRect().width + gap;
  element.scrollBy({
    left: direction * distance,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
onMounted(() => {
  update();
  observer = new ResizeObserver(update);
  if (track.value) observer.observe(track.value);
});
onUpdated(update);
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <section class="product-carousel" :aria-label="label || title">
    <div class="carousel-heading">
      <h2>{{ title }}</h2>
      <div class="carousel-arrows">
        <RoundButton
          :disabled="!canBack"
          aria-label="Previous items"
          @click="move(-1)"
          >←</RoundButton
        >
        <RoundButton
          :disabled="!canNext"
          aria-label="Next items"
          @click="move(1)"
          >→</RoundButton
        >
      </div>
    </div>
    <div
      ref="track"
      class="rail carousel-track"
      tabindex="0"
      @scroll.passive="update"
      @keydown.left.self.prevent="move(-1)"
      @keydown.right.self.prevent="move(1)"
    >
      <slot />
    </div>
  </section>
</template>
