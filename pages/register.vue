<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useMeta(() => "register");
</script>
<template><IdentityForm mode="register" /></template>
