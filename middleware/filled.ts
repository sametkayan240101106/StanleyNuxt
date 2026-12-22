export default defineNuxtRouteMiddleware(() => {
  if (import.meta.client && !useCart().count) return navigateTo("/cart");
});
