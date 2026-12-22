<script setup lang="ts">
defineProps<{ n: number; min?: number }>();
defineEmits<{ change: [value: number] }>();
</script>
<template>
  <div class="row">
    <RoundButton
      aria-label="Decrease"
      :disabled="n <= (min ?? 0)"
      @click="$emit('change', n - 1)"
      >−</RoundButton
    >{{ n
    }}<RoundButton aria-label="Increase" @click="$emit('change', n + 1)"
      >+</RoundButton
    >
  </div>
</template>
