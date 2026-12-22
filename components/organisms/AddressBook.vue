<script setup lang="ts">
const auth = useAuth(),
  ui = useUi();
function edit(i: number) {
  ui.editing = i;
  ui.panel = "address";
}
</script>
<template>
  <div class="stack">
    <AddressTile
      v-for="(a, i) in auth.addresses"
      :key="i"
      :address="a"
      @edit="edit(i)"
    /><ActionButton light @click="edit(-1)">Add address</ActionButton>
  </div>
</template>
