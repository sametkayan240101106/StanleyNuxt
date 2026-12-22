<script setup lang="ts">
import type { HomeHero } from "~/types";
defineProps<{ banner: HomeHero; first?: boolean }>();
const loaded = ref(false);
const picture = ref<HTMLImageElement>();
onMounted(() => {
  if (picture.value?.complete) loaded.value = true;
});
</script>
<template>
  <section
    class="homepage-hero"
    :class="[
      banner.align,
      { 'homepage-hero--last': banner.align === 'bottom-left', loaded },
    ]"
  >
    <NuxtLink
      class="hero-picture-link"
      :to="banner.to"
      :aria-label="banner.title"
    >
      <picture
        ><source media="(min-width: 960px)" :srcset="banner.wide" />
        <img
          ref="picture"
          @load="loaded = true"
          :src="banner.small"
          alt=""
          :loading="first ? 'eager' : 'lazy'"
      /></picture>
    </NuxtLink>
    <div class="homepage-hero-copy">
      <img
        v-if="banner.logo"
        class="homepage-collab-logo"
        :src="banner.logo"
        alt="Stanley and Farm Rio"
      />
      <component :is="first ? 'h1' : 'h2'">{{ banner.title }}</component>
      <p v-if="banner.copy">{{ banner.copy }}</p>
      <NuxtLink :to="banner.to">Shop Now</NuxtLink>
    </div>
  </section>
</template>
