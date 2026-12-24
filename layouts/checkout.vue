<script setup lang="ts"></script>
<template>
  <div class="co">
    <div class="co-head">
      <div>
        <NuxtLink to="/"><BrandMark /></NuxtLink>
        <NuxtLink to="/cart" aria-label="Your Cart"
          ><svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linejoin="round"
          >
            <path
              d="M5 7h14l1.5 11a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3zM9 10V5a3 3 0 1 1 6 0v5"
            /></svg
        ></NuxtLink>
      </div>
    </div>
    <main><slot /></main>
  </div>
</template>
