<script setup lang="ts">
const ready = useState("mounted", () => false);
onMounted(() => (ready.value = true));
</script>
<template>
  <div>
    <NuxtLoadingIndicator color="#222" /><NuxtLayout><NuxtPage /></NuxtLayout
    ><ClientOnly><StorePanels /></ClientOnly>
  </div>
</template>
