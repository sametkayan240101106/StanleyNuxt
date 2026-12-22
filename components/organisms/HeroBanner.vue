<script setup lang="ts">
import type { Banner } from "~/types";
defineProps<{
  banner: Banner;
  title: string;
  to: string;
  copy: string;
  first?: boolean;
}>();
</script>
<template>
  <section class="hero">
    <picture
      ><source media="(min-width:1024px)" :srcset="banner.wide" />
      <img :src="banner.small" :alt="title" :loading="first ? 'eager' : 'lazy'"
    /></picture>
    <div>
      <component :is="first ? 'h1' : 'h2'">{{ title }}</component>
      <p>{{ copy }}</p>
      <NuxtLink class="link" :to="to">Shop now</NuxtLink>
    </div>
  </section>
</template>
