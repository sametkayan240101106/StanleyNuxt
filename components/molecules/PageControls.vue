<script setup lang="ts">
defineProps<{ page: number; total: number }>();
defineEmits<{ move: [n: number] }>();
</script>
<template>
  <div class="row center">
    <RoundButton
      :disabled="page === 1"
      aria-label="Previous"
      @click="$emit('move', page - 1)"
      >‹</RoundButton
    >{{ page }} / {{ Math.ceil(total / 12)
    }}<RoundButton
      :disabled="page * 12 >= total"
      aria-label="Next"
      @click="$emit('move', page + 1)"
      >›</RoundButton
    >
  </div>
</template>
