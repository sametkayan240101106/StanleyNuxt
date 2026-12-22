<script setup lang="ts">
const auth = useAuth(),
  ui = useUi(),
  check = useValidation(),
  error = ref("");
const data = reactive({
  ...(auth.addresses[ui.editing] || {
    name: "",
    street: "",
    city: "",
    zip: "",
  }),
});
function save() {
  error.value = check.address(data);
  if (error.value) return;
  auth.addresses.splice(
    ui.editing < 0 ? auth.addresses.length : ui.editing,
    ui.editing < 0 ? 0 : 1,
    { ...data },
  );
  ui.panel = "";
  ui.notify("Address saved");
}
</script>
<template>
  <form class="stack" @submit.prevent="save" novalidate>
    <h2>Delivery address</h2>
    <small>Use fictional details only.</small
    ><FormField v-model="data.name" label="Full name" /><FormField
      v-model="data.street"
      label="Street"
    /><FormField v-model="data.city" label="City" /><FormField
      v-model="data.zip"
      label="ZIP"
    /><FormError>{{ error }}</FormError
    ><ActionButton>Save address</ActionButton>
  </form>
</template>
