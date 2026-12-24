<script setup lang="ts">
defineProps<{ compact?: boolean }>();
const ui = useUi();
const { $identity } = useNuxtApp();
const links = [
  ["Profile", "/account"],
  ["Orders", "/account/orders"],
  ["Favorites", "/account/favorites"],
  ["Rewards", "/pages/rewards"],
  ["Take Back", "/pages/take-back-program"],
  ["Contact Us", "/pages/contact-help-support"],
  ["FAQ", "/pages/faq"],
] as const;
async function logout() {
  ui.panel = "";
  await $identity("logout");
  await navigateTo("/");
}
</script>
<template>
  <nav
    aria-label="Account"
    :class="compact ? 'account-options' : 'account-sidebar'"
  >
    <NuxtLink
      v-for="[label, path] in links"
      :key="path"
      :to="path"
      @click="ui.panel = ''"
      >{{ label }}</NuxtLink
    >
    <button v-if="!compact" type="button" @click="logout">Sign Out</button>
  </nav>
</template>
