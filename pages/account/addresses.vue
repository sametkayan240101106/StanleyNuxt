<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Addresses");
const user = useAuth();
</script>
<template>
  <section>
    <h1>Addresses</h1>
    <AddressBook />
  </section>
</template>
