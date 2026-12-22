<script setup lang="ts">
import type { NuxtError } from "#app";
defineProps<{ error: NuxtError }>();
</script>
<template>
  <main class="narrow">
    <BrandMark />
    <h1>
      {{
        error.statusCode === 404
          ? "404 · Page not found"
          : "Something went wrong"
      }}
    </h1>
    <ActionButton @click="clearError({ redirect: '/' })"
      >Continue shopping</ActionButton
    >
  </main>
</template>
