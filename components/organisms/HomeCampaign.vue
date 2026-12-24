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
      :aria-label="banner.title || banner.copy"
    >
      <picture
        ><source media="(min-width: 990px)" :srcset="banner.wide" />
        <img
          ref="picture"
          @load="loaded = true"
          :src="banner.small"
          alt=""
          loading="eager"
      /></picture>
    </NuxtLink>
    <div class="homepage-hero-copy">
      <img
        v-if="banner.logo"
        class="homepage-collab-logo"
        :src="banner.logo"
        alt="Stanley and Farm Rio"
      />
      <component v-if="banner.title" :is="first ? 'h1' : 'h2'">{{
        banner.title
      }}</component>
      <p v-if="banner.copy">{{ banner.copy }}</p>
      <NuxtLink :to="banner.to"
        >Shop Now <span aria-hidden="true">&rarr;</span></NuxtLink
      >
    </div>
  </section>
</template>
<style scoped>
.homepage-hero .hero-picture-link img {
  display: block;
  height: auto;
  max-height: none;
  aspect-ratio: auto 2.335;
}
.homepage-hero.sale img {
  aspect-ratio: auto 3;
}
.homepage-hero .homepage-hero-copy {
  left: 48px;
  right: auto;
  top: 50%;
  bottom: auto;
  transform: translateY(-50%);
  text-align: left;
  color: #111;
  max-width: min(45%, 560px);
}
.intro .homepage-hero-copy {
  color: white;
}
@media (min-width: 990px) {
  .intro .homepage-hero-copy p {
    font-size: clamp(18px, 1.68vw, 24px);
  }
}
.homepage-hero.sale .homepage-hero-copy {
  inset: auto 0 32px;
  max-width: none;
  text-align: center;
  transform: none;
}
.sale .homepage-hero-copy p {
  font-size: 16px;
  margin: 0 auto 8px;
}
.sale .homepage-hero-copy a {
  margin: 0;
}
.homepage-hero-copy span {
  display: inline-block;
  margin-left: 4px;
  transition: transform 0.25s;
}
.homepage-hero-copy a:hover span {
  transform: translateX(4px);
}
@media (max-width: 989px) {
  .homepage-hero .hero-picture-link img {
    aspect-ratio: auto 931/1089;
  }
  .homepage-hero.sale img {
    aspect-ratio: auto 931/1045;
  }
  .homepage-hero.lunch img {
    aspect-ratio: auto 931/953;
  }
  .homepage-hero .homepage-hero-copy {
    left: 24px;
    top: 16px;
    transform: none;
    max-width: calc(100% - 48px);
  }
  .homepage-hero.sale .homepage-hero-copy {
    bottom: 20px;
  }
  .sale .homepage-hero-copy p {
    font-size: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .homepage-hero .hero-picture-link img,
  .homepage-hero-copy a,
  .homepage-hero-copy span {
    transition: none;
    transform: none;
  }
}
</style>
