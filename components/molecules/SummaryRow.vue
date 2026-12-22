<script setup lang="ts">
defineProps<{ name: string; price: number }>();
</script>
<template>
  <div class="spread">
    <strong>{{ name }}</strong
    ><MoneyText :amount="price" />
  </div>
</template>
