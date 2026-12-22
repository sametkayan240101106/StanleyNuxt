<script setup lang="ts">
import type { Review } from "~/types";
defineProps<{ review: Review }>();
</script>
<template>
  <article class="box">
    <StarScore :stars="review.stars" />
    <h3>{{ review.title }}</h3>
    <p>{{ review.body }}</p>
  </article>
</template>
