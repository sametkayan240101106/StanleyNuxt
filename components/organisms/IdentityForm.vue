<script setup lang="ts">
const props = defineProps<{ mode: "login" | "register" | "reset" }>(),
  ui = useUi(),
  route = useRoute(),
  { $identity } = useNuxtApp(),
  check = useValidation();
const email = ref(""),
  password = ref(""),
  message = ref(""),
  busy = ref(false);
async function submit() {
  message.value = check.identity(email.value, password.value, props.mode);
  if (message.value) return;
  busy.value = true;
  try {
    await $identity(props.mode, email.value, password.value);
    if (props.mode === "reset") {
      message.value =
        "Reset requested. For local testing check the emulator terminal.";
      return;
    }
    ui.panel = "";
    const next = String(route.query.next || "");
    await navigateTo(
      next.startsWith("/checkout/") ||
        next.startsWith("/account/") ||
        /^\/pages\/order-tracking(?:\?order=[a-z0-9-]+)?$/i.test(next)
        ? next
        : "/account",
    );
  } catch {
    message.value = "Check your details and the local account service.";
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h1>
      {{
        mode === "register"
          ? "Create account"
          : mode === "login"
            ? "Sign in"
            : "Reset password"
      }}
    </h1>
    <small>Classroom simulation · Use test credentials only</small
    ><FormField label="Email" type="email" v-model="email" /><FormField
      v-if="mode !== 'reset'"
      type="password"
      label="Password"
      v-model="password"
    /><FormError v-if="message">{{ message }}</FormError
    ><ActionButton :disabled="busy">{{
      busy ? "Working…" : "Continue"
    }}</ActionButton
    ><NuxtLink class="link" v-if="mode !== 'register'" to="/register"
      >Create account</NuxtLink
    ><NuxtLink class="link" v-if="mode !== 'login'" to="/login"
      >Sign in</NuxtLink
    ><NuxtLink v-if="mode === 'login'" class="link" to="/reset"
      >Forgot password?</NuxtLink
    >
  </form>
</template>
