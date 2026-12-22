<script setup lang="ts">
import type { Address } from "~/types";
defineProps<{ address: Address }>();
defineEmits<{ edit: [] }>();
</script>
<template>
  <article class="box">
    <strong>{{ address.name }}</strong>
    <p>{{ address.street }}, {{ address.city }} {{ address.zip }}</p>
    <ActionButton light @click="$emit('edit')">Edit address</ActionButton>
  </article>
</template>
