<script setup lang="ts">
import type { Product } from "~/types";
defineProps<{ item: Product; liked: boolean }>();
defineEmits<{ peek: []; like: [] }>();
</script>
<template>
  <article class="tile">
    <NuxtLink :to="'/products/' + item.id"
      ><PhotoFrame :src="item.gallery[0]" :alt="item.title" />
      <div class="spread">
        <strong>{{ item.title }}</strong
        ><MoneyText :amount="item.price" />
      </div>
      <small
        >{{ item.brand }} · {{ item.colors.length }} colors</small
      ></NuxtLink
    ><RoundButton
      class="heart"
      :aria-pressed="liked"
      aria-label="Favorite"
      @click="$emit('like')"
      >{{ liked ? "♥" : "♡" }}</RoundButton
    ><button class="peek" @click="$emit('peek')">Quick view</button>
  </article>
</template>
