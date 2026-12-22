<script setup lang="ts">
defineProps<{ label: string; type?: string; hint?: string }>();
const value = defineModel<string>();
</script>
<template>
  <FieldLabel
    >{{ label
    }}<TextBox
      v-model="value"
      :type="type || 'text'"
      :placeholder="hint"
      required
  /></FieldLabel>
</template>
