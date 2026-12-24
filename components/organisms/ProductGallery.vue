<script setup lang="ts">
defineProps<{ images: string[]; title: string; custom: boolean }>();
const dialog = ref<HTMLDialogElement>(),
  slide = ref(0),
  start = ref(0);
function show(index: number) {
  slide.value = index;
  dialog.value?.showModal();
}
function move(delta: number, total: number) {
  slide.value = (slide.value + delta + total) % total;
}
</script>
<template>
  <section class="pd-gallery" aria-label="Product photos">
    <button
      v-for="(image, i) in images"
      :key="image"
      @click="show(i)"
      :aria-label="'Zoom photo ' + (i + 1)"
    >
      <img
        :src="image"
        :alt="title + ' ' + (i + 1)"
        :loading="i ? 'lazy' : 'eager'"
      />
      <span v-if="!i && custom" class="pd-badge">⚝ Customizable</span>
    </button>
    <dialog
      ref="dialog"
      aria-label="Product image"
      @click.self="dialog?.close()"
      @keydown.left.prevent="move(-1, images.length)"
      @keydown.right.prevent="move(1, images.length)"
      @touchstart="start = $event.touches[0].clientX"
      @touchend="
        Math.abs(start - $event.changedTouches[0].clientX) > 40 &&
        move(start > $event.changedTouches[0].clientX ? 1 : -1, images.length)
      "
    >
      <img :src="images[slide]" :alt="title" @click="dialog?.close()" />
      <button aria-label="Close photo" @click="dialog?.close()">×</button>
      <template v-if="images.length > 1"
        ><button aria-label="Previous photo" @click="move(-1, images.length)">
          ‹</button
        ><button aria-label="Next photo" @click="move(1, images.length)">
          ›
        </button></template
      >
    </dialog>
  </section>
</template>
