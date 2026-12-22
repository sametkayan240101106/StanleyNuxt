<script setup lang="ts">
defineProps<{ colors: string[] }>();
const color = defineModel<string>();
</script>
<template>
  <div>
    <p>Color · {{ color }}</p>
    <div class="row">
      <ColorDot
        v-for="c in colors"
        :key="c"
        :color="c"
        :aria-pressed="color === c"
        @click="color = c"
      />
    </div>
  </div>
</template>
