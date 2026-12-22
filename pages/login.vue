<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useMeta(() => "login");
</script>
<template><IdentityForm mode="login" /></template>
