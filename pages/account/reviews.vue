<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Reviews");
const user = useAuth();
</script>
<template>
  <section>
    <h1>Reviews</h1>
    <LoadState :empty="!user.reviews.length"
      ><ReviewTile v-for="(item, i) in user.reviews" :key="i" :review="item"
    /></LoadState>
  </section>
</template>
