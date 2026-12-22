export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.client && !useAuth().profile)
    return navigateTo({ path: "/login", query: { next: to.fullPath } });
});
