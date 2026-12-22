<script setup lang="ts">
import type { Line } from "~/types";
defineProps<{ line: Line }>();
defineEmits<{ change: [n: number] }>();
</script>
<template>
  <div class="line">
    <PhotoFrame :src="line.image" :alt="line.title" />
    <div>
      <NuxtLink :to="'/products/' + line.id">{{ line.title }}</NuxtLink>
      <p>{{ line.color }}</p>
      <QuantityPicker
        :n="line.quantity"
        @change="$emit('change', $event)"
      /><button class="link" @click="$emit('change', 0)">Remove</button>
    </div>
    <MoneyText :amount="line.price * line.quantity" />
  </div>
</template>
