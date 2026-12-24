<script setup lang="ts">
const ui = useUi();
</script>
<template>
  <div class="member-shell">
    <div class="member-top">
      <NuxtLink to="/"><BrandMark /></NuxtLink>
      <button
        type="button"
        aria-label="My account"
        aria-haspopup="dialog"
        @click="ui.panel = 'account'"
      >
        <svg
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
        >
          <circle cx="16" cy="16" r="12.5" />
          <circle cx="16" cy="12.5" r="4" />
          <path d="M8 25.5c3-6.5 13-6.5 16 0" />
        </svg>
      </button>
    </div>
    <main class="member-layout">
      <AccountMenu />
      <div class="member-content"><slot /></div>
    </main>
  </div>
</template>
