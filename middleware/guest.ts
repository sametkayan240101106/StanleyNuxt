export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && useAuth().profile) return navigateTo("/account");
});
