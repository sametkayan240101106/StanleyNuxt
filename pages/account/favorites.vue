<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Favorites");
const user = useAuth();
const fav = useFavorites();
</script>
<template>
  <section>
    <h1>Favorites</h1>
    <LoadState :empty="!fav.items.length"
      ><ProductGrid :items="fav.items"
    /></LoadState>
  </section>
</template>
