<script setup lang="ts">
defineProps<{ image: string }>();
const paused = ref(false);
</script>
<template>
  <section
    class="home-ticker"
    :class="{ paused }"
    aria-label="Shipping announcement"
  >
    <div class="home-ticker-window">
      <div class="home-ticker-strip">
        <div
          v-for="n in 8"
          :key="n"
          class="home-ticker-copy"
          :aria-hidden="n !== 1"
        >
          <span>Now Available: Expedited Shipping</span
          ><img :src="image" alt="Stanley" /><span>Gifts for All</span
          ><img :src="image" alt="" />
        </div>
      </div>
    </div>
    <button
      type="button"
      :aria-label="paused ? 'Play Announcement' : 'Pause Announcement'"
      @click="paused = !paused"
    >
      {{ paused ? "▶" : "Ⅱ" }}
    </button>
  </section>
</template>
