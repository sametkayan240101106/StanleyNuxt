<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useMeta(() => "reset");
</script>
<template><IdentityForm mode="reset" /></template>
