<script setup lang="ts">
const { $identity } = useNuxtApp();
async function logout() {
  await $identity("logout");
  await navigateTo("/");
}
</script>
<template>
  <nav class="stack">
    <NuxtLink to="/account">Profile</NuxtLink
    ><NuxtLink to="/account/orders">Orders</NuxtLink
    ><NuxtLink to="/account/addresses">Addresses</NuxtLink
    ><NuxtLink to="/account/favorites">Favorites</NuxtLink
    ><NuxtLink to="/account/reviews">Reviews</NuxtLink
    ><ActionButton light @click="logout">Sign out</ActionButton>
  </nav>
</template>
