<script setup lang="ts"></script>
<template>
  <div>
    <StoreHeader />
    <main class="wrap split">
      <AccountMenu />
      <section><slot /></section>
    </main>
    <StoreFooter />
  </div>
</template>
