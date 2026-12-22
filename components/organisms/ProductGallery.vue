<script setup lang="ts">
defineProps<{ images: string[]; title: string }>();
const slide = defineModel<number>({ default: 0 }),
  start = ref(0);
</script>
<template>
  <section
    class="gallery"
    @touchstart="start = $event.touches[0].clientX"
    @touchend="
      Math.abs(start - $event.changedTouches[0].clientX) > 40 &&
      (slide =
        (slide +
          (start > $event.changedTouches[0].clientX ? 1 : -1) +
          images.length) %
        images.length)
    "
  >
    <div class="thumbs">
      <button
        v-for="(src, i) in images"
        :key="src"
        :aria-pressed="slide === i"
        @click="slide = i"
      >
        <PhotoFrame :src="src" :alt="title + ' ' + (i + 1)" />
      </button>
    </div>
    <div class="zoom">
      <Transition name="fade" mode="out-in"
        ><img :key="slide" :src="images[slide]" :alt="title"
      /></Transition>
    </div>
  </section>
</template>
