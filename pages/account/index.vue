<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Profile");
const user = useAuth();
const ui = useUi();
</script>
<template>
  <section>
    <h1>Profile</h1>
    <form
      v-if="user.profile"
      class="stack"
      @submit.prevent="ui.notify('Changes saved')"
    >
      <FormField label="Display name" v-model="user.profile.name" />
      <p>{{ user.profile.email }}</p>
      <ActionButton>Done</ActionButton>
    </form>
  </section>
</template>
