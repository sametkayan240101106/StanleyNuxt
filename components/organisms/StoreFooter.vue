<script setup lang="ts"></script>
<template>
  <footer>
    <BrandMark />
    <div>
      <h3>Explore</h3>
      <NuxtLink to="/explore">All collections & stories</NuxtLink
      ><NuxtLink to="/about">About</NuxtLink
      ><NuxtLink to="/sale">Sale</NuxtLink>
    </div>
    <div>
      <h3>Help</h3>
      <NuxtLink to="/contact">Contact</NuxtLink
      ><NuxtLink to="/help">FAQ</NuxtLink
      ><NuxtLink to="/returns">Returns</NuxtLink>
    </div>
    <div>
      <h3>Account</h3>
      <NuxtLink to="/account">My profile</NuxtLink
      ><NuxtLink to="/account/favorites">Favorites</NuxtLink
      ><NuxtLink to="/cart">Bag</NuxtLink>
    </div>
    <div>
      <h3>Classroom demo</h3>
      <NuxtLink to="/privacy">Privacy</NuxtLink
      ><NuxtLink to="/terms">Terms</NuxtLink><small>No real sales</small>
    </div>
  </footer>
</template>
