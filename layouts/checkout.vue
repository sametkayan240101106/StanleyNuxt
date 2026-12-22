<script setup lang="ts"></script>
<template>
  <main class="narrow">
    <div class="spread">
      <NuxtLink to="/"><BrandMark /></NuxtLink
      ><NuxtLink to="/cart">Bag</NuxtLink>
    </div>
    <p>01 Address → 02 Shipping → 03 Payment</p>
    <slot />
  </main>
</template>
